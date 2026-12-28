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
  const integrated = !game.modules.get("gm-vision")?.active;
  register("enableGmVision", true, { config: integrated, onChange: refreshGmVision });
  for (const [key, value] of [
    ["brightness", 50],
    ["fogReveal", 100],
  ]) {
    register(key, value, {
      type: Number,
      range: { min: 0, max: 100, step: 5 },
      scope: "client",
      config: false,
      onChange: refreshGmVision,
    });
  }
  register("enableRevealObservableTokens", false, {
    config: !game.modules.get("reveal-observable-tokens")?.active,
    onChange: refreshVisibility,
  });
  register("activeGmVision", false, { scope: "client", config: false, onChange: refreshGmVision });

  register("invisibleTokensCanSee", false, { onChange: refreshHiddenSources });
  register("invisibleTokensEmitLight", false, { onChange: refreshHiddenSources });
  register("tokenWarpEnable", true);
  // Derive the initial choice from the world before anyone uses the new selector.
  register("doNotRevealMyMap", true, { config: false });
  register("tokenWarpWallsCancelTokenAnimation", true, { config: false });
  const previous = setting("doNotRevealMyMap") ? "all" : setting("tokenWarpWallsCancelTokenAnimation") ? "gm" : "none";
  register("wallMode", previous, {
    type: String,
    choices: Object.fromEntries(["all", "gm", "none"].map((mode) => [mode, MODULE_ID + ".walls." + mode])),
  });
  register("tokenWarpDefaultTokenAnimationSwitch", false);
  register("tokenWarpExcludedScenes", "", { type: String, config: false });
  register("tokenWarpDefaultTokenAnimation", 6, { type: Number, range: { min: 1, max: 20, step: 1 } });
  register("debug", false, { scope: "client" });
}

export function registerShortcut(name, key, onDown, { modifiers = [], restricted = true, onUp } = {}) {
  game.keybindings.register(MODULE_ID, name, {
    name: `${MODULE_ID}.keybinding.${name}.name`,
    hint: `${MODULE_ID}.keybinding.${name}.hint`,
    editable: [{ key, modifiers }],
    restricted,
    onDown,
    onUp,
  });
}
