import { MODULE_ID } from "./constants.js";
import { setting } from "./settings.js";

function hiddenVision(wrapped) {
  if (wrapped()) return true;
  return (
    this.document.hidden &&
    setting("invisibleTokensCanSee") &&
    !this.isPreview &&
    canvas.visibility.tokenVision &&
    this.hasSight &&
    this.document.level === canvas.level.id &&
    (this.controlled || this.isOwner)
  );
}

function hiddenLight(wrapped) {
  if (wrapped()) return true;
  const { hidden, light } = this.document;
  if (!hidden || !setting("invisibleTokensEmitLight") || light.negative || !(light.dim || light.bright)) return false;
  return (
    canvas.darknessLevel >= light.darkness.min &&
    canvas.darknessLevel <= light.darkness.max &&
    !this.document.hasStatusEffect(CONFIG.specialStatusEffects.BURROW)
  );
}

export function registerHiddenSources() {
  if (!game.user.isGM) {
    libWrapper.register(MODULE_ID, "CONFIG.Token.objectClass.prototype._isVisionSource", hiddenVision, "WRAPPER");
  }
  libWrapper.register(MODULE_ID, "CONFIG.Token.objectClass.prototype._isLightSource", hiddenLight, "WRAPPER");
}
