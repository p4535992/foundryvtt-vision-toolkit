import { setting } from "./settings.js";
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

export function holdInstant(held) {
  instantHeld = held;
  return true;
}

function crossesWall(token, movement) {
  if (movement.passed.waypoints.some((step) => step.level !== movement.origin.level)) return true;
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
  if (operation.animate === false || !movement.passed.waypoints.length) return;
  const gm = game.user.isGM;
  const warp = setting("tokenWarpEnable") && !isExcluded(token.parent);
  const instant =
    (gm && setting("noTokenAnimationAsGM")) ||
    (warp && (setting("tokenWarpDefaultTokenAnimationSwitch") || instantHeld));
  const mode = setting("wallMode");
  const checkWalls = mode === "all" || (mode === "gm" && gm && warp);

  if (instant || (checkWalls && crossesWall(token, movement))) {
    operation.animate = false;
    debug("Skipped movement animation", token.id);
  } else if (warp && operation.animation?.duration == null && operation.animation?.movementSpeed == null) {
    operation.animation ??= {};
    operation.animation.movementSpeed = setting("tokenWarpDefaultTokenAnimation");
  }
}
