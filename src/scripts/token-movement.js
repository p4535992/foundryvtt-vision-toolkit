import { setting } from "./settings.js";
import { clearDrag, noteMovement, showDrag } from "./movement-indicators.js";
import { debug } from "./logger.js";

export function isExcluded(scene) {
  return setting("tokenWarpExcludedScenes")
    .split(";")
    .some((entry) => {
      const id = entry.trim();
      return id === scene.id || id === scene.uuid;
    });
}

let instantHeld = false;
let dragClones;
const instantOperations = new WeakSet();

function useInstant(warp) {
  return (
    (game.user.isGM && setting("noTokenAnimationAsGM")) ||
    (warp && (setting("tokenWarpDefaultTokenAnimationSwitch") || instantHeld))
  );
}

export function beginDrag(clones) {
  dragClones = clones;
  if (useInstant(setting("tokenWarpEnable") && !isExcluded(canvas.scene))) showDrag(clones);
  else clearDrag();
}

export function endDrag() {
  dragClones = undefined;
  clearDrag();
}

export function holdInstant(held) {
  if (instantHeld === held) return true;
  instantHeld = held;
  if (dragClones) beginDrag(dragClones);
  return true;
}

function crossesWall(token, movement) {
  if (!token.object || !token.parent.isView) return false;
  let origin = token.getMovementOrigin(movement.origin);
  for (const step of movement.passed.waypoints) {
    const destination = token.getMovementOrigin(step);
    if (token.object.checkCollision(destination, { origin, type: "move", mode: "any" })) return true;
    origin = destination;
  }
  return false;
}

/** Adjust the initiating update only. Foundry owns the validated path and destination. */
export function onPreMoveToken(token, movement, operation) {
  if (!movement.passed.waypoints.length) return;
  // Foundry may share one update operation across a selection.
  if (operation.animate === false && !instantOperations.has(operation)) return;
  const gm = game.user.isGM;
  const warp = setting("tokenWarpEnable") && !isExcluded(token.parent);
  const instant = useInstant(warp);
  const mode = setting("wallMode");
  const checkWalls = mode === "all" || (mode === "gm" && gm && warp);

  const changesLevel = movement.passed.waypoints.some((step) => step.level !== movement.origin.level);
  if (instant || (checkWalls && (changesLevel || crossesWall(token, movement)))) {
    operation.animate = false;
    if (gm) {
      instantOperations.add(operation);
      noteMovement(token, movement, changesLevel ? "level" : instant ? "instant" : "wall");
    }
    debug("Skipped movement animation", token.id);
  } else if (operation.animate === false) {
    noteMovement(token, movement, "instant");
  } else if (warp && operation.animation?.duration == null && operation.animation?.movementSpeed == null) {
    operation.animation ??= {};
    operation.animation.movementSpeed = setting("tokenWarpDefaultTokenAnimation");
  }
}
