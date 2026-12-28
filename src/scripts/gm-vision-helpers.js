import { MODULE_ID } from "./constants.js";
import { HatchFilter } from "./hatch-filter.js";
import { setting } from "./settings.js";
import { perspective, perspectiveTokenVisible } from "./perspective-visibility.js";

let active = false;
let preview = false;
let fog;
let darknessFilter;

export function previewGmVision(value) {
  preview = value;
  refreshGmVision();
}

function available() {
  return game.user.isGM && !game.modules.get("gm-vision")?.active && !game.settings.get("core", "noCanvas");
}

export function toggleGmVision() {
  if (!available() || !setting("enableGmVision") || !canvas.ready) return false;
  void game.settings.set(MODULE_ID, "activeGmVision", !setting("activeGmVision"));
  return true;
}

export function refreshGmVision() {
  if (!available()) return;
  active = !preview && !perspective && setting("enableGmVision") && setting("activeGmVision");
  if (!canvas.ready) return;
  canvas.perception.update({ refreshVision: true });
  ui.controls.render();
}

function onLightingMenu(event) {
  if (toggleGmVision()) event.preventDefault();
}

function renderControls(_app, element) {
  const button = element.querySelector('[data-control="lighting"]');
  if (!button) return;
  button.classList.toggle("fa-solid", active);
  button.classList.toggle("fa-regular", !active);
  button.addEventListener("contextmenu", onLightingMenu);
}

function tokenVisibility(wrapped) {
  if (perspective) return perspectiveTokenVisible(this);
  const visible = wrapped();
  if (!active || this.isPreview || this.isFilteredOut || this._preview?.previewType === "config") return visible;
  if (!visible && (this._testCulled() || !canvas.effects.visionSources.some((source) => source.active))) return false;
  if (!visible || this.document.hidden) this.detectionFilter = HatchFilter.shared;
  return true;
}

// Keep the configured filter chain, including any system-specific post-processing.
function extendIlluminationFilter() {
  CONFIG.Canvas.visualEffectsMaskingFilter = class extends CONFIG.Canvas.visualEffectsMaskingFilter {
    static defaultUniforms = { ...super.defaultUniforms, visionToolkitActive: false, visionToolkitBrightness: 0.5 };
    static fragmentHeader = `${super.fragmentHeader}\nuniform bool visionToolkitActive;\nuniform float visionToolkitBrightness;\n`;

    static fragmentPostProcess(modes) {
      return `${super.fragmentPostProcess(modes)}
        if (visionToolkitActive && mode == ${this.FILTER_MODES.ILLUMINATION}) {
          vec3 bright = 0.5 + 0.5 * sqrt(max(finalColor.rgb, vec3(0.0)));
          finalColor.rgb = mix(finalColor.rgb, bright, min(1.0, 2.0 * visionToolkitBrightness));
          finalColor.rgb = mix(finalColor.rgb, vec3(1.0), max(0.0, 2.0 * visionToolkitBrightness - 1.0));
        }`;
    }
  };
}

export function registerGmVision() {
  if (!game.user.isGM) return;
  libWrapper.register(MODULE_ID, "CONFIG.Token.objectClass.prototype.isVisible", tokenVisibility, "MIXED");
  if (!available()) return;
  refreshGmVision();
  extendIlluminationFilter();

  Hooks.on("renderSceneControls", renderControls);
  Hooks.on("drawCanvasVisibility", (group) => {
    fog = group.addChild(new PIXI.LegacyGraphics().beginFill(0xffffff).drawShape(canvas.dimensions.rect).endFill());
    fog.visible = active;
    fog.alpha = setting("fogReveal") / 100;
  });
  Hooks.on("drawCanvasDarknessEffects", (layer) => {
    darknessFilter = new PIXI.AlphaFilter(0.5);
    darknessFilter.enabled = active;
    layer.filters = [...(layer.filters ?? []), darknessFilter];
  });
  Hooks.on("sightRefresh", () => {
    if (fog) {
      fog.visible = active;
      fog.alpha = setting("fogReveal") / 100;
    }
    if (darknessFilter) {
      darknessFilter.enabled = active;
      darknessFilter.alpha = 1 - setting("brightness") / 100;
    }
    const uniforms = canvas.effects.illumination.filter?.uniforms;
    if (uniforms) {
      uniforms.visionToolkitActive = active;
      uniforms.visionToolkitBrightness = setting("brightness") / 100;
    }
  });
  Hooks.on("canvasTearDown", () => {
    preview = false;
    active = setting("enableGmVision") && setting("activeGmVision");
    fog = undefined;
    darknessFilter = undefined;
  });
}
