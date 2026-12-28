import { MODULE_ID } from "./constants.js";
import { HatchFilter } from "./hatch-filter.js";
import { setting } from "./settings.js";

let active = false;
let fog;
let darknessFilter;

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
  active = setting("enableGmVision") && setting("activeGmVision");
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
  const visible = wrapped();
  if (!active || this.isPreview || this.isFilteredOut || this._preview?.previewType === "config") return visible;
  if (!visible && (this._testCulled() || !canvas.effects.visionSources.some((source) => source.active))) return false;
  if (!visible || this.document.hidden) this.detectionFilter = HatchFilter.shared;
  return true;
}

// Keep the configured filter chain, including any system-specific post-processing.
function extendIlluminationFilter() {
  CONFIG.Canvas.visualEffectsMaskingFilter = class extends CONFIG.Canvas.visualEffectsMaskingFilter {
    static defaultUniforms = { ...super.defaultUniforms, visionToolkitActive: false };
    static fragmentHeader = `${super.fragmentHeader}\nuniform bool visionToolkitActive;\n`;

    static fragmentPostProcess(modes) {
      return `${super.fragmentPostProcess(modes)}
        if (visionToolkitActive && mode == ${this.FILTER_MODES.ILLUMINATION}) {
          finalColor.rgb = 0.5 + 0.5 * sqrt(max(finalColor.rgb, vec3(0.0)));
        }`;
    }
  };
}

export function registerGmVision() {
  if (!available()) return;
  refreshGmVision();
  libWrapper.register(MODULE_ID, "CONFIG.Token.objectClass.prototype.isVisible", tokenVisibility, "WRAPPER");
  extendIlluminationFilter();

  Hooks.on("renderSceneControls", renderControls);
  Hooks.on("drawCanvasVisibility", (group) => {
    fog = group.addChild(new PIXI.LegacyGraphics().beginFill(0xffffff).drawShape(canvas.dimensions.rect).endFill());
    fog.visible = active;
  });
  Hooks.on("drawCanvasDarknessEffects", (layer) => {
    darknessFilter = new PIXI.AlphaFilter(0.5);
    darknessFilter.enabled = active;
    layer.filters = [...(layer.filters ?? []), darknessFilter];
  });
  Hooks.on("sightRefresh", () => {
    if (fog) fog.visible = active;
    if (darknessFilter) darknessFilter.enabled = active;
    const uniforms = canvas.effects.illumination.filter?.uniforms;
    if (uniforms) uniforms.visionToolkitActive = active;
  });
  Hooks.on("canvasTearDown", () => {
    fog = undefined;
    darknessFilter = undefined;
  });
}
