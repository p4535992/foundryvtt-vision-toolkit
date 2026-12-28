import { MODULE_ID } from "./scripts/constants.js";
import { registerSettings, registerShortcut } from "./scripts/settings.js";
import { registerGmVision, refreshGmVision, toggleGmVision } from "./scripts/gm-vision-helpers.js";
import { registerIgnoreVision, toggleIgnoreVision } from "./scripts/ignore-vision-helpers.js";
import { registerHiddenSources } from "./scripts/hidden-token-can-see-and-light-helpers.js";
import { registerObservableTokens } from "./scripts/reveal-observable-tokens-helpers.js";
import { onPreMoveToken } from "./scripts/token-movement.js";

Hooks.once("init", () => {
  registerSettings(refreshGmVision);
  registerShortcut("toggleVision", "KeyI", toggleIgnoreVision);
  if (!game.modules.get("gm-vision")?.active) registerShortcut("activeGmVision", "KeyG", toggleGmVision);
});

Hooks.once("setup", () => {
  if (game.settings.get("core", "noCanvas")) return;
  if (!game.modules.get("lib-wrapper")?.active || !globalThis.libWrapper) {
    if (game.user.isGM) ui.notifications.error(game.i18n.localize(`${MODULE_ID}.missingLibWrapper`));
    return;
  }

  registerIgnoreVision();
  registerGmVision();
  registerObservableTokens();
  registerHiddenSources();
  Hooks.on("preMoveToken", onPreMoveToken);
});
