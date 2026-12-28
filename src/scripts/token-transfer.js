import { MODULE_ID } from "./constants.js";

let pending = false;
const label = (key, data = {}) => game.i18n.format(`${MODULE_ID}.transfer.${key}`, data);

async function chooseLevel(scene, count) {
  const select = document.createElement("select");
  select.name = "level";
  for (const level of scene.availableLevels) {
    const option = new Option(level.name, level.id);
    option.toggleAttribute("selected", level === canvas.level);
    select.add(option);
  }
  const choice = (_event, button) => ({
    level: button.form.elements.level.value,
    pick: button.dataset.action === "pick",
  });
  return foundry.applications.api.DialogV2.wait({
    id: "vision-toolkit-transfer",
    position: { width: 540 },
    window: { title: label("title") },
    content: `<label class="form-group"><span>${label("level", { count })}</span>${select.outerHTML}</label>
      <p class="hint">${label("hint")}</p>`,
    buttons: [
      { action: "pick", label: label("pick"), callback: choice },
      { action: "keep", label: label("keep"), callback: choice },
      { action: "cancel", label: "Cancel" },
    ],
  });
}

// Intercept one click before the canvas can start a drag, select a token or open a HUD.
function pickDestination(level) {
  return new Promise((resolve) => {
    const controller = new AbortController();
    const options = { capture: true, signal: controller.signal };
    const banner = document.createElement("div");
    banner.id = "vision-toolkit-destination";
    banner.setAttribute("role", "status");
    banner.style.cssText =
      "position:fixed;top:15%;left:50%;transform:translateX(-50%);z-index:10000;pointer-events:none;background:#17242eee;color:white;padding:10px 18px;border-radius:6px";
    banner.textContent = label("destination", { level: level.name });
    document.body.append(banner);

    function finish(point) {
      controller.abort();
      Hooks.off("canvasTearDown", teardown);
      banner.remove();
      resolve(point);
    }
    const teardown = Hooks.on("canvasTearDown", () => finish(null));
    // A closing dialog also blurs its focused button. Only cancel when the window loses focus.
    window.addEventListener("blur", () => finish(null), { signal: controller.signal });
    window.addEventListener(
      "keydown",
      (event) => {
        if (event.key !== "Escape") return;
        event.stopImmediatePropagation();
        event.preventDefault();
        finish(null);
      },
      options,
    );
    window.addEventListener(
      "pointerdown",
      (event) => {
        if (event.target !== canvas.app.view || event.button !== 0) return;
        event.stopImmediatePropagation();
        event.preventDefault();
        finish(canvas.canvasCoordinatesFromClient({ x: event.clientX, y: event.clientY }));
      },
      options,
    );
  });
}

function position(token) {
  const { x, y, level, elevation } = token._source;
  return { x, y, level, elevation };
}

function unchanged(scene, entries) {
  return entries.every(
    ({ token, origin }) =>
      scene.tokens.get(token.id) === token &&
      !token.locked &&
      !token.object?.isDragged &&
      Object.entries(origin).every(([k, v]) => token._source[k] === v),
  );
}

function destinations(scene, entries, target, point) {
  const { token: anchor, origin } = entries[0];
  const center = anchor.getCenterPoint(origin);
  const snapped =
    point &&
    anchor.getSnappedPosition({
      x: origin.x + point.x - center.x,
      y: origin.y + point.y - center.y,
    });
  const instructions = {};
  for (const { token, origin: start } of entries) {
    const source = scene.levels.get(start.level);
    const x = snapped ? Math.round(start.x + snapped.x - origin.x) : start.x;
    const y = snapped ? Math.round(start.y + snapped.y - origin.y) : start.y;
    const { width, height } = token.getSize();
    const bounds = canvas.dimensions.rect;
    if (x < bounds.left || y < bounds.top || x + width > bounds.right || y + height > bounds.bottom) return null;
    const elevation =
      target === source
        ? start.elevation
        : target.clampElevation(target.elevation.base + start.elevation - source.elevation.base, token.depth);
    if (start.x === x && start.y === y && start.level === target.id && start.elevation === elevation) continue;
    // A single native displacement has no intermediate positions, movement cost or ruler.
    instructions[token.id] = {
      destination: { x, y, elevation, level: target.id, action: "displace" },
      autoRotate: false,
      showRuler: false,
      constrainOptions: { ignoreWalls: true, ignoreCost: true },
    };
  }
  return instructions;
}

async function transfer(scene, selected) {
  const entries = selected.map(({ document: token }) => ({ token, origin: position(token) }));
  const previous = canvas.level;
  const choice = await chooseLevel(scene, entries.length);
  if (!choice?.level) return;
  const target = scene.levels.get(choice.level);
  const valid = () =>
    game.user.isGM &&
    canvas.ready &&
    canvas.scene === scene &&
    scene.availableLevels.has(target) &&
    unchanged(scene, entries);
  if (!valid() || canvas.level !== previous) return ui.notifications.warn(label("changed"));
  let point;
  if (choice.pick) {
    if (target !== previous) await scene.view({ level: target.id });
    if (!valid() || canvas.level !== target) return ui.notifications.warn(label("changed"));
    point = await pickDestination(target);
    if (!point) {
      if (
        canvas.ready &&
        canvas.scene === scene &&
        canvas.level === target &&
        previous !== target &&
        scene.availableLevels.has(previous)
      ) {
        await scene.view({ level: previous.id });
      }
      return;
    }
  }
  if (!valid() || (choice.pick && canvas.level !== target)) return ui.notifications.warn(label("changed"));
  const moves = destinations(scene, entries, target, point);
  if (!moves) return ui.notifications.warn(label("bounds"));
  if (!Object.keys(moves).length) return ui.notifications.info(label("same"));
  const results = await scene.moveTokens(moves, { animate: false });
  if (Object.keys(moves).some((id) => !results[id])) return ui.notifications.warn(label("failed"));
  if (previous !== target && canvas.ready && canvas.scene === scene && canvas.level === previous) {
    await scene.view({ level: target.id });
  }
}

export function startTransfer() {
  if (!game.user.isGM || !canvas.ready || pending) return false;
  const selected = canvas.tokens.controlled;
  if (!selected.length) {
    ui.notifications.warn(label("select"));
    return true;
  }
  if (selected.some((token) => token.isDragged || token.document.locked)) {
    ui.notifications.warn(label("locked"));
    return true;
  }
  pending = true;
  transfer(canvas.scene, selected)
    .catch((error) => {
      console.error(MODULE_ID, error);
      ui.notifications.error(label("failed"));
    })
    .finally(() => {
      pending = false;
    });
  return true;
}
