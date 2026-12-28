import { MODULE_ID } from "./constants.js";
import { setting } from "./settings.js";
import { beginDrag, endDrag } from "./token-movement.js";
import { perspective } from "./perspective-visibility.js";

let ignoreVision = false;
let dragging = false;
let preview = false;

export function isIgnoring() {
  return ignoreVision;
}

export function previewToken(value) {
  if (value === preview) return false;
  if (value && (!canvas.ready || !canvas.tokens.controlled.some((t) => t.hasSight))) return false;
  preview = value;
  refresh();
  return true;
}

function refresh() {
  if (!canvas.ready) return;
  if (preview || (!ignoreVision && !dragging)) {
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
  beginDrag(event.interactionData.clones);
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
    endDrag();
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
    preview = false;
  });
  libWrapper.register(
    MODULE_ID,
    "CONFIG.Canvas.groups.visibility.groupClass.prototype.tokenVision",
    (wrapped) => wrapped() && (!!perspective || preview || (!ignoreVision && !dragging)),
    "WRAPPER",
  );
  libWrapper.register(MODULE_ID, "CONFIG.Token.objectClass.prototype._initializeDragLeft", startDrag, "WRAPPER");
  libWrapper.register(MODULE_ID, "CONFIG.Token.objectClass.prototype._finalizeDragLeft", finishDrag, "WRAPPER");
}
