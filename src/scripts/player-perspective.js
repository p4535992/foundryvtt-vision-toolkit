import { MODULE_ID } from "./constants.js";
import { previewToken } from "./ignore-vision-helpers.js";
import { previewGmVision, refreshGmVision } from "./gm-vision-helpers.js";
import { loadPerspectiveFog } from "./perspective-fog.js";
import { perspective, registerPerspectiveVisibility, setPerspective } from "./perspective-visibility.js";

const label = (key) => game.i18n.localize(`${MODULE_ID}.perspective.${key}`);
const group = "@group";
let session;

function updateBanner() {
  if (!perspective || !session || session.request.signal.aborted) return;
  const { scene, level, status, root } = session;
  const mode =
    !scene.tokenVision || !canvas.fog.fogExploration ? "noFog" : canvas.fog.sharedExploration ? "shared" : "saved";
  const items = [level.name, label(mode)];
  if (scene.tokenVision && !canvas.effects.visionSources.some((source) => source.active)) items.push(label("noSight"));
  const message = items.join(" · ");
  if (status.textContent !== message) status.textContent = message;
  if (session.loading) {
    session.loading = false;
    const { signal } = session.request;
    // Keep the map covered until Foundry renders the first frame with the new vision sources.
    canvas.app.ticker.addOnce(
      () => {
        if (!signal.aborted) root.classList.remove("vt-loading");
      },
      undefined,
      PIXI.UPDATE_PRIORITY.LOW - 1,
    );
  }
}

function refreshView() {
  refreshGmVision();
  for (const token of canvas.tokens.placeables) {
    token.initializeVisionSource();
    token.renderFlags.set({ refreshState: true, refreshVisibility: true });
  }
  for (const layer of [canvas.tiles, canvas.drawings]) {
    for (const object of layer.placeables) object.renderFlags.set({ refreshVisibility: true });
  }
  canvas.perception.update({ refreshVision: true, refreshLighting: true });
}

function closeView(redraw = true) {
  const view = session;
  if (!view) return;
  session = undefined;
  view.request?.abort();
  view.events.abort();
  view.root.close();
  view.root.remove();
  const previous = perspective;
  setPerspective(undefined);
  previous?.fog.destroy();
  if (redraw && canvas.ready && canvas.scene === view.scene && canvas.level === view.level) {
    canvas.pan(view.camera);
    refreshView();
  }
}

async function switchView() {
  const view = session;
  const { scene, level, select, root, status } = view;
  view.request?.abort();
  view.request = new AbortController();
  const { signal } = view.request;
  const users = game.users.filter((user) => !user.isGM && (select.value === group || user.id === select.value));
  if (!users.length || !game.user.isGM) return closeView();
  view.loading = false;
  root.classList.add("vt-loading");
  status.textContent = label("loading");
  try {
    const fog = await loadPerspectiveFog(scene, level, users, signal);
    if (signal.aborted || !canvas.ready || canvas.scene !== scene || canvas.level !== level || !game.user.isGM) {
      fog.destroy();
      if (!signal.aborted) closeView();
      return;
    }
    perspective?.fog.destroy();
    setPerspective({ users, fog });
    fog.attach();
    view.loading = true;
    refreshView();
  } catch (error) {
    if (signal.aborted) return;
    closeView();
    console.error(MODULE_ID, error);
    ui.notifications.error(label("failed"));
  }
}

function openView(players) {
  const root = document.createElement("dialog");
  root.id = "vision-toolkit-perspective";
  root.setAttribute("aria-label", label("title"));
  root.innerHTML = `<section>
    <strong><i class="fa-solid fa-user-group"></i> ${label("title")}</strong>
    <select aria-label="${label("title")}"></select>
    <button type="button" class="vt-refresh" title="${label("refresh")}" aria-label="${label("refresh")}"><i class="fa-solid fa-rotate-right"></i></button>
    <button type="button" class="vt-exit">${label("exit")} · Esc</button>
    <small role="status"></small>
  </section>`;
  const select = root.querySelector("select");
  for (const user of players)
    select.add(new Option(user.name + " · " + label(user.active ? "online" : "offline"), user.id));
  select.add(new Option(label("group"), group));
  const owner = players.find((user) =>
    canvas.tokens.controlled.some((t) => t.actor?.testUserPermission(user, "OWNER")),
  );
  if (owner) select.value = owner.id;
  const camera = { x: canvas.stage.pivot.x, y: canvas.stage.pivot.y, scale: canvas.stage.scale.x };
  const events = new AbortController();
  session = {
    root,
    select,
    scene: canvas.scene,
    level: canvas.level,
    events,
    camera,
    status: root.querySelector("small"),
  };
  root.querySelector(".vt-exit").onclick = () => closeView();
  root.querySelector(".vt-refresh").onclick = switchView;
  select.onchange = switchView;
  root.oncancel = (event) => {
    event.preventDefault();
    closeView();
  };
  // The modal keeps pointer actions off the map. Only local pan and zoom are forwarded.
  root.onpointerdown = (event) => {
    if (event.target === root && event.button === 0) root.setPointerCapture(event.pointerId);
  };
  root.onpointermove = (event) => {
    if (!root.hasPointerCapture(event.pointerId)) return;
    const { pivot, scale } = canvas.stage;
    canvas.pan({ x: pivot.x - event.movementX / scale.x, y: pivot.y - event.movementY / scale.y });
  };
  root.onwheel = (event) => {
    if (event.target !== root) return;
    event.preventDefault();
    event.stopPropagation();
    canvas.pan({ scale: canvas.stage.scale.x * (event.deltaY < 0 ? 1.1 : 1 / 1.1) });
  };
  window.addEventListener(
    "keydown",
    (event) => {
      event.stopImmediatePropagation();
      if (event.key === "Escape") {
        event.preventDefault();
        closeView();
      }
    },
    { capture: true, signal: events.signal },
  );
  document.body.append(root);
  root.showModal();
  void switchView();
}

export function startPerspective() {
  if (session) {
    closeView();
    return true;
  }
  if (
    !game.user.isGM ||
    !globalThis.canvas?.ready ||
    !game.modules.get("lib-wrapper")?.active ||
    !globalThis.libWrapper
  )
    return false;
  if (game.modules.get("player-perspective")?.active) {
    ui.notifications.warn(label("conflict"));
    return true;
  }
  if (
    canvas.tokens.controlled.some((t) => t.isDragged) ||
    document.querySelector("#vision-toolkit-destination, #vision-toolkit-transfer")
  )
    return false;
  const players = game.users
    .filter((user) => !user.isGM)
    .sort((a, b) => Number(b.active) - Number(a.active) || a.name.localeCompare(b.name));
  if (!players.length) {
    ui.notifications.warn(label("empty"));
    return true;
  }
  if (previewToken(false)) previewGmVision(false);
  openView(players);
  return true;
}

export function registerPerspective() {
  registerPerspectiveVisibility();
  Hooks.on("sightRefresh", () => {
    if (!perspective) return;
    perspective.fog.attach();
    updateBanner();
  });
  Hooks.on("canvasTearDown", () => closeView(false));
  Hooks.on("deleteUser", () => closeView());
  Hooks.on("updateUser", (_user, changes) => {
    if ("role" in changes) closeView();
  });
  Hooks.on("updateActor", (_actor, changes) => {
    if (perspective && "ownership" in changes) refreshView();
  });
}
