import { MODULE_ID } from "./constants.js";
import { clearPreview, feedback, indicatorsEnabled, previewTransfer } from "./movement-indicators.js";

let pending = false;
const label = (key, data = {}) => game.i18n.format(`${MODULE_ID}.transfer.${key}`, data);

async function chooseLevel(scene, entries) {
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
    content: `<label class="form-group"><span>${label("level", { count: entries.length })}</span>${select.outerHTML}</label>
      <p class="hint">${label("hint")}</p>`,
    render: (_event, dialog) => {
      if (!indicatorsEnabled()) return;
      const levels = dialog.element.querySelector("select");
      const update = () => {
        const target = scene.levels.get(levels.value);
        if (target && unchanged(scene, entries)) previewTransfer(destinations(scene, entries, target).placements);
      };
      levels.addEventListener("change", update);
      update();
    },
    buttons: [
      { action: "pick", label: label("pick"), callback: choice },
      { action: "keep", label: label("keep"), callback: choice },
      { action: "cancel", label: "Cancel" },
    ],
  });
}

// Intercept one click before the canvas can start a drag, select a token or open a HUD.
function pickDestination(scene, entries, level) {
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
      clearPreview();
      banner.remove();
      resolve(point);
    }
    const coordinates = (event) => canvas.canvasCoordinatesFromClient({ x: event.clientX, y: event.clientY });
    if (indicatorsEnabled()) {
      let pointer, frame;
      function refresh() {
        frame = undefined;
        if (!pointer || !unchanged(scene, entries)) return clearPreview();
        const { placements, invalid } = destinations(scene, entries, level, coordinates(pointer));
        previewTransfer(placements, { ghost: true, invalid });
      }
      const schedule = () => {
        frame ??= requestAnimationFrame(refresh);
      };
      const pan = Hooks.on("canvasPan", schedule);
      controller.signal.addEventListener("abort", () => {
        Hooks.off("canvasPan", pan);
        cancelAnimationFrame(frame);
      });
      window.addEventListener(
        "pointermove",
        (event) => {
          pointer = event.target === canvas.app.view ? event : null;
          schedule();
        },
        options,
      );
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
        finish(coordinates(event));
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
  const placements = [];
  let invalid = false;
  for (const { token, origin: start } of entries) {
    const source = scene.levels.get(start.level);
    const x = snapped ? Math.round(start.x + snapped.x - origin.x) : start.x;
    const y = snapped ? Math.round(start.y + snapped.y - origin.y) : start.y;
    const { width, height } = token.getSize();
    const bounds = canvas.dimensions.rect;
    if (x < bounds.left || y < bounds.top || x + width > bounds.right || y + height > bounds.bottom) invalid = true;
    const elevation =
      target === source
        ? start.elevation
        : target.clampElevation(target.elevation.base + start.elevation - source.elevation.base, token.depth);
    placements.push({ token, origin: start, destination: { x, y, elevation, level: target.id } });
  }
  return { placements, invalid };
}

function instructionsFor(placements) {
  const instructions = {};
  for (const { token, origin, destination } of placements) {
    if (Object.keys(origin).every((key) => origin[key] === destination[key])) continue;
    // A single native displacement has no intermediate positions, movement cost or ruler.
    instructions[token.id] = {
      destination: { ...destination, action: "displace" },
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
  const choice = await chooseLevel(scene, entries).finally(clearPreview);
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
    point = await pickDestination(scene, entries, target);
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
  const { placements, invalid } = destinations(scene, entries, target, point);
  if (invalid) {
    for (const { token, destination } of placements)
      feedback(token, "blocked", game.i18n.localize(`${MODULE_ID}.indicator.bounds`), destination);
    return ui.notifications.warn(label("bounds"));
  }
  const moves = instructionsFor(placements);
  if (!Object.keys(moves).length) return ui.notifications.info(label("same"));
  const results = await scene.moveTokens(moves, { animate: false });
  const failed = Object.keys(moves).some((id) => !results[id]);
  if (!failed && previous !== target && canvas.ready && canvas.scene === scene && canvas.level === previous) {
    await scene.view({ level: target.id });
  }
  for (const { token } of placements) {
    if (moves[token.id]) feedback(token, results[token.id] ? "arrival" : "blocked");
  }
  if (failed) ui.notifications.warn(label("failed"));
}

export function startTransfer() {
  if (!game.user.isGM || !canvas.ready || pending) return false;
  const selected = canvas.tokens.controlled;
  if (!selected.length) {
    ui.notifications.warn(label("select"));
    return true;
  }
  const blocked = selected.filter((token) => token.isDragged || token.document.locked);
  if (blocked.length) {
    for (const token of blocked) feedback(token.document, "blocked");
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
