import { MODULE_ID } from "./constants.js";
import { HatchFilter } from "./hatch-filter.js";
import { setting } from "./settings.js";

function observableVisibility(wrapped) {
  // Core already tests all visibility points and assigns special detection modes.
  if (wrapped()) return true;
  if (
    !setting("enableRevealObservableTokens") ||
    this.isPreview ||
    this._preview?.previewType === "config" ||
    this.isFilteredOut ||
    this.document.hidden ||
    !canvas.visibility.tokenVision ||
    this.vision?.active ||
    !this.actor?.testUserPermission(game.user, CONST.DOCUMENT_OWNERSHIP_LEVELS.OBSERVER) ||
    this._testCulled()
  )
    return false;

  this.detectionFilter = HatchFilter.shared;
  return true;
}

export function registerObservableTokens() {
  if (game.user.isGM || game.modules.get("reveal-observable-tokens")?.active) return;
  libWrapper.register(MODULE_ID, "CONFIG.Token.objectClass.prototype.isVisible", observableVisibility, "WRAPPER");
}
