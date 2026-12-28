import { MODULE_ID } from "./constants.js";
import { setting } from "./settings.js";
import { HatchFilter } from "./hatch-filter.js";

export let perspective;

export function setPerspective(value) {
  perspective = value;
}

function allowed(document, level) {
  return perspective.users.some((user) => document?.testUserPermission(user, level));
}

// Model the player's combined sight with no token selected, independent of GM selection.
function visionSource(wrapped) {
  if (!perspective) return wrapped();
  if (!canvas.visibility.tokenVision || !this.hasSight || this.isPreview || this.document.level !== canvas.level.id)
    return false;
  if (this.document.hidden) return setting("invisibleTokensCanSee") && allowed(this.actor, "OWNER");
  return allowed(this.actor, "OBSERVER");
}

export function perspectiveTokenVisible(token) {
  token.detectionFilter = null;
  if (token.document.hidden || token.isPreview || token.isFilteredOut || token._testCulled()) return false;
  if (!canvas.visibility.tokenVision || token.vision?.active) return true;
  if (canvas.visibility.testVisibility(token.document.getVisibilityTestPoints(), { tolerance: 0, object: token }))
    return true;
  if (!setting("enableRevealObservableTokens") || !allowed(token.actor, "OBSERVER")) return false;
  token.detectionFilter = HatchFilter.shared;
  return true;
}

function noteVisible(wrapped) {
  if (!perspective) return wrapped();
  if (this.isPreview || this.hasPreview || this.isFilteredOut) return false;
  const note = this.document;
  const target = note.page ?? note.entry;
  const author = perspective.users.some((user) => note.author?.id === user.id);
  if (!author && !(target ? allowed(target, "LIMITED") : note._source.author === null || note.author?.isGM === false))
    return false;
  if (!canvas.visibility.tokenVision || note.global) return true;
  return (
    perspective.fog.explored(note) ||
    canvas.visibility.testVisibility({ x: note.x, y: note.y }, { tolerance: note.iconSize / 4, object: this })
  );
}

function artworkVisible(wrapped) {
  if (perspective && this.document.hidden && !perspective.users.some((u) => this.document.author?.id === u.id))
    return false;
  return wrapped();
}

export function registerPerspectiveVisibility() {
  const wrap = (path, fn) => libWrapper.register(MODULE_ID, "CONFIG." + path, fn, "MIXED");
  wrap("Token.objectClass.prototype._isVisionSource", visionSource);
  wrap("Note.objectClass.prototype.isVisible", noteVisible);
  for (const type of ["Tile", "Drawing"]) wrap(type + ".objectClass.prototype.isVisible", artworkVisible);
  wrap("Canvas.fogManager.prototype.commit", function (wrapped, ...args) {
    if (!perspective) return wrapped(...args);
  });
  const visibility = "Canvas.groups.visibility.groupClass.prototype.";
  // Without a sight source core would otherwise fall back to the GM's unrestricted map.
  wrap(visibility + "testVisibility", function (wrapped, ...args) {
    if (perspective && this.tokenVision && !canvas.effects.visionSources.some((s) => s.active)) return false;
    return wrapped(...args);
  });
  wrap(visibility + "restrictVisibility", function (wrapped, ...args) {
    if (perspective && this.tokenVision) this.visible = true;
    return wrapped(...args);
  });
  Hooks.on("sightRefresh", () => {
    if (!perspective) return;
    for (const door of canvas.controls.doors.children) {
      if (door.wall.document.door === CONST.WALL_DOOR_TYPES.SECRET) door.visible = false;
    }
  });
  Hooks.on("refreshToken", (token) => {
    if (!perspective) return;
    if (token.border) token.border.visible = false;
    if (!allowed(token.actor, "OWNER")) {
      const modes = CONST.TOKEN_DISPLAY_MODES;
      if (token.bars && [modes.OWNER, modes.OWNER_HOVER].includes(token.document.displayBars))
        token.bars.visible = false;
      if (token.nameplate && [modes.OWNER, modes.OWNER_HOVER].includes(token.document.displayName))
        token.nameplate.visible = false;
    }
  });
}
