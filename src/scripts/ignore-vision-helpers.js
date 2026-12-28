import { MODULE_ID } from "./constants.js";
import { setting } from "./settings.js";

let ignoreVision = false;
let dragging = false;

function refresh() {
  if (!canvas.ready) return;
  if (!ignoreVision && !dragging) {
    for (const token of canvas.tokens.controlled) token.initializeVisionSource();
  }
  canvas.perception.update({ refreshVision: true });
}

function setIgnored(value) {
  ignoreVision = value;
  const tool = ui.controls.controls?.tokens?.tools.ignoreVision;
  if (tool && tool.active !== value) {
    tool.active = value;
    ui.controls.render();
  }
  refresh();
}

export function toggleIgnoreVision() {
  if (!game.user.isGM || game.settings.get("core", "noCanvas") || !canvas.ready) return false;
  setIgnored(!ignoreVision);
  return true;
}

function addControl(controls) {
  const tools = controls.tokens?.tools;
  if (!tools) return;
  tools.ignoreVision = {
    name: "ignoreVision",
    title: `${MODULE_ID}.toggle`,
    icon: "fa-solid fa-eye-slash",
    order: Object.keys(tools).length + 1,
    toggle: true,
    active: ignoreVision,
    onChange: (_event, active) => setIgnored(active),
  };
}

// A cancelled waypoint is still a drag. Only finalization ends the override.
function startDrag(wrapped, event) {
  const result = wrapped(event);
  if (setting("disableVisionOnDragAsGM") && canvas.tokens.controlled.some((token) => token.hasSight)) {
    dragging = true;
    refresh();
  }
  return result;
}

function finishDrag(wrapped, event) {
  try {
    return wrapped(event);
  } finally {
    if (dragging) {
      dragging = false;
      refresh();
    }
  }
}

export function registerIgnoreVision() {
  if (!game.user.isGM) return;
  Hooks.on("getSceneControlButtons", addControl);
  Hooks.on("canvasTearDown", () => {
    dragging = false;
  });
  libWrapper.register(
    MODULE_ID,
    "CONFIG.Canvas.groups.visibility.groupClass.prototype.tokenVision",
    (wrapped) => wrapped() && !ignoreVision && !dragging,
    "WRAPPER",
  );
  libWrapper.register(MODULE_ID, "CONFIG.Token.objectClass.prototype._initializeDragLeft", startDrag, "WRAPPER");
  libWrapper.register(MODULE_ID, "CONFIG.Token.objectClass.prototype._finalizeDragLeft", finishDrag, "WRAPPER");
}
