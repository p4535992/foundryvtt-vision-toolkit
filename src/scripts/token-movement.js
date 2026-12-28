import { setting } from "./settings.js";
import { debug } from "./logger.js";

function isExcluded(scene) {
  return setting("tokenWarpExcludedScenes")
    .split(";")
    .some((entry) => {
      const id = entry.trim();
      return id === scene.id || id === scene.uuid;
    });
}

function crossesWall(token, movement) {
  if (!token.object || !token.parent.isView) return false;
  let previous = movement.origin;
  let origin = token.getMovementOrigin(previous);
  for (const step of movement.passed.waypoints) {
    if (previous.level !== step.level) return true;
    const destination = token.getMovementOrigin(step);
    if (token.object.checkCollision(destination, { origin, type: "move", mode: "any" })) return true;
    origin = destination;
    previous = step;
  }
  return false;
}

/** Adjust the initiating update only. Foundry owns the validated path and destination. */
export function onPreMoveToken(token, movement, operation) {
  if (operation.animate === false || !movement.passed.waypoints.length) return;
  const gm = game.user.isGM;
  const warp = setting("tokenWarpEnable") && !isExcluded(token.parent);
  const instant =
    (gm && setting("noTokenAnimationAsGM")) ||
    (warp && (setting("tokenWarpDefaultTokenAnimationSwitch") || game.keyboard.downKeys.has("KeyQ")));
  const checkWalls = setting("doNotRevealMyMap") || (warp && gm && setting("tokenWarpWallsCancelTokenAnimation"));

  if (instant || (checkWalls && crossesWall(token, movement))) {
    operation.animate = false;
    debug("Skipped movement animation", token.id);
  } else if (warp && operation.animation?.duration == null && operation.animation?.movementSpeed == null) {
    operation.animation ??= {};
    operation.animation.movementSpeed = setting("tokenWarpDefaultTokenAnimation");
  }
}
