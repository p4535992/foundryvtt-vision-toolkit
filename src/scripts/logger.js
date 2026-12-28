import { MODULE_ID } from "./constants.js";

export function debug(message, ...details) {
  if (game.settings.get(MODULE_ID, "debug")) console.debug(`${MODULE_ID} | ${message}`, ...details);
}
