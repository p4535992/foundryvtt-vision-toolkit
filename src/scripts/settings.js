import { MODULE_ID } from "./constants.js";

export function setting(key) {
  return game.settings.get(MODULE_ID, key);
}

function refreshHiddenSources() {
  if (!globalThis.canvas?.ready) return;
  // The perception manager only refreshes existing sources. Re-evaluate eligibility too.
  for (const token of canvas.tokens.placeables) {
    if (token.document.hidden) token.initializeSources();
  }
}

function refreshVisibility() {
  if (globalThis.canvas?.ready) canvas.perception.update({ refreshVision: true });
}

export function registerSettings(refreshGmVision) {
  function register(key, defaultValue, options = {}) {
    const label = `${MODULE_ID}.setting.${key}`;
    game.settings.register(MODULE_ID, key, {
      name: `${label}.name`,
      hint: `${label}.hint`,
      scope: "world",
      config: true,
      type: Boolean,
      default: defaultValue,
      ...options,
    });
  }

  register("disableVisionOnDragAsGM", false);
  register("noTokenAnimationAsGM", false);
  register("enableGmVision", true, { onChange: refreshGmVision });
  register("enableRevealObservableTokens", false, { onChange: refreshVisibility });
  register("activeGmVision", false, { scope: "client", config: false, onChange: refreshGmVision });
  register("doNotRevealMyMap", true);
  register("invisibleTokensCanSee", false, { onChange: refreshHiddenSources });
  register("invisibleTokensEmitLight", false, { onChange: refreshHiddenSources });
  register("tokenWarpEnable", true);
  register("tokenWarpWallsCancelTokenAnimation", true);
  register("tokenWarpDefaultTokenAnimationSwitch", false);
  register("tokenWarpExcludedScenes", "", { type: String });
  register("tokenWarpDefaultTokenAnimation", 6, { type: Number, range: { min: 1, max: 20, step: 1 } });
  register("debug", false, { scope: "client" });
}

export function registerShortcut(name, key, onDown) {
  const { CONTROL } = foundry.helpers.interaction.KeyboardManager.MODIFIER_KEYS;
  game.keybindings.register(MODULE_ID, name, {
    name: `${MODULE_ID}.keybinding.${name}.name`,
    hint: `${MODULE_ID}.keybinding.${name}.hint`,
    editable: [{ key, modifiers: [CONTROL] }],
    restricted: true,
    onDown,
  });
}
