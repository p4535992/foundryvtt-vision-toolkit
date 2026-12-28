import { MODULE_ID } from "./scripts/constants.js";
import { registerSettings, registerShortcut } from "./scripts/settings.js";
import { registerGmVision, refreshGmVision, toggleGmVision, previewGmVision } from "./scripts/gm-vision-helpers.js";
import { registerIgnoreVision, toggleIgnoreVision, previewToken } from "./scripts/ignore-vision-helpers.js";
import { registerHiddenSources } from "./scripts/hidden-token-can-see-and-light-helpers.js";
import { registerObservableTokens } from "./scripts/reveal-observable-tokens-helpers.js";
import { registerIndicators } from "./scripts/movement-indicators.js";
import { holdInstant, onPreMoveToken, endDrag } from "./scripts/token-movement.js";
import { startTransfer } from "./scripts/token-transfer.js";
import { addGmTools } from "./scripts/gm-panel.js";
import { registerPerspective, startPerspective } from "./scripts/player-perspective.js";

function preview(active) {
  if (!game.user.isGM || !previewToken(active)) return false;
  previewGmVision(active);
  return true;
}

function releaseKeys() {
  endDrag();
  holdInstant(false);
  preview(false);
}

Hooks.once("init", () => {
  registerSettings(refreshGmVision);
  const { CONTROL, SHIFT } = foundry.helpers.interaction.KeyboardManager.MODIFIER_KEYS;
  registerShortcut("toggleVision", "KeyI", toggleIgnoreVision, { modifiers: [CONTROL] });
  if (!game.modules.get("gm-vision")?.active)
    registerShortcut("activeGmVision", "KeyG", toggleGmVision, { modifiers: [CONTROL] });
  registerShortcut("instant", "KeyJ", () => holdInstant(true), { restricted: false, onUp: () => holdInstant(false) });
  registerShortcut("transfer", "KeyJ", startTransfer, { modifiers: [SHIFT] });
  registerShortcut("preview", "KeyV", () => preview(true), { onUp: () => preview(false) });
  registerShortcut("perspective", "KeyV", startPerspective, { modifiers: [SHIFT] });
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
  if (game.user.isGM) {
    registerIndicators();
    registerPerspective();
    Hooks.on("getSceneControlButtons", addGmTools);
  }
  window.addEventListener("blur", releaseKeys);
  Hooks.on("canvasTearDown", releaseKeys);
  Hooks.on("preMoveToken", onPreMoveToken);
});
