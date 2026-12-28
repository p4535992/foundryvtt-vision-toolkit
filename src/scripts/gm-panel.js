import { MODULE_ID } from "./constants.js";
import { indicatorDefaults, indicatorOptions, setting } from "./settings.js";
import { isIgnoring, toggleIgnoreVision } from "./ignore-vision-helpers.js";
import { isExcluded } from "./token-movement.js";
import { startTransfer } from "./token-transfer.js";
import { startPerspective } from "./player-perspective.js";

function text(key) {
  return game.i18n.localize(`${MODULE_ID}.${key}`);
}

function binding(action) {
  const keys = game.keybindings.get(MODULE_ID, action);
  const keyboard = foundry.helpers.interaction.KeyboardManager;
  return keys
    .map((k) => [...(k.modifiers ?? []), k.key].map((code) => keyboard.getKeycodeDisplayString(code)).join("+"))
    .join(", ");
}

function toggle(key, checked, title, action) {
  return `<label class="form-group">
    <input type="checkbox" name="${key}" ${checked ? "checked" : ""}>
    <span>${title}</span> <kbd>${binding(action)}</kbd>
  </label>`;
}

function range(key) {
  return `<label class="form-group"><span>${text("setting." + key + ".name")}</span>
    <input name="${key}" type="range" min="0" max="100" step="5" value="${setting(key)}">
    <output>${setting(key)}%</output></label>`;
}

function indicatorFields(options) {
  const title = (key) => text("indicator." + key);
  const checkbox = (key) =>
    `<label><input type="checkbox" name="${key}" ${options[key] ? "checked" : ""}>${title(key)}</label>`;
  const slider = (key, min, max, step, unit) => `<label>${title(key)}
    <input type="range" name="${key}" min="${min}" max="${max}" step="${step}" value="${options[key]}" data-unit="${unit}">
    <output>${options[key]}${unit}</output></label>`;
  const colors = ["level", "instant", "wall", "blocked", "arrival"].map(
    (key) => `<label><input type="color" name="${key}" value="${options[key]}">${title(key)}</label>`,
  );
  return `<p class="hint">${text("setting.indicators.hint")}</p>
    <div class="vt-colors">${checkbox("enabled")}${checkbox("animate")}</div>
    ${slider("opacity", 20, 100, 5, "%")}
    ${slider("duration", 300, 3000, 100, " ms")}
    <div class="vt-colors">${colors.join("")}
      <button type="button" class="vt-reset">${title("reset")}</button>
    </div>`;
}

function renderPanel(_event, dialog) {
  const form = dialog.element.querySelector("form");
  form.querySelector(".vt-perspective").addEventListener("click", async (event) => {
    event.stopPropagation();
    await dialog.close();
    startPerspective();
  });
  const options = form.querySelector(".vt-options");
  form.querySelector("details").addEventListener("toggle", () => dialog.setPosition({ height: "auto" }));
  options.addEventListener("click", (event) => {
    if (!event.target.closest(".vt-reset")) return;
    event.preventDefault();
    event.stopPropagation();
    options.innerHTML = indicatorFields(indicatorDefaults);
    game.settings.set(MODULE_ID, "indicators", { ...indicatorDefaults });
  });
  form.addEventListener("input", ({ target }) => {
    if (target.type === "range") target.nextElementSibling.value = target.value + (target.dataset.unit ?? "%");
  });
  form.addEventListener("change", ({ target }) => {
    if (options.contains(target)) {
      const value =
        target.type === "checkbox" ? target.checked : target.type === "range" ? target.valueAsNumber : target.value;
      game.settings.set(MODULE_ID, "indicators", { ...indicatorOptions(), [target.name]: value });
    } else if (target.name === "ignoreVision") {
      if (target.checked !== isIgnoring()) toggleIgnoreVision();
    } else if (target.name === "activeGmVision") {
      game.settings.set(MODULE_ID, target.name, target.checked);
    } else if (["brightness", "fogReveal"].includes(target.name)) {
      game.settings.set(MODULE_ID, target.name, target.valueAsNumber);
    }
  });
}

async function openPanel() {
  const standalone = game.modules.get("gm-vision")?.active;
  const vision = !standalone && setting("enableGmVision");
  const content = `<fieldset><legend>${text("panel.local")}</legend>
    ${
      vision
        ? toggle("activeGmVision", setting("activeGmVision"), text("setting.activeGmVision.name"), "activeGmVision") +
          range("brightness") +
          range("fogReveal")
        : `<p class="hint">${text(standalone ? "panel.external" : "panel.disabled")}</p>`
    }
    ${toggle("ignoreVision", isIgnoring(), text("toggle"), "toggleVision")}
    <p class="hint">${text("panel.compare")} <kbd>${binding("preview")}</kbd></p>
    <button type="button" class="vt-perspective"><i class="fa-solid fa-user-group"></i>
      ${text("perspective.title")} <kbd>${binding("perspective")}</kbd></button>
  </fieldset>
  <fieldset><legend>${text("panel.movement")}</legend>
    <p>${text("transfer.title")} <kbd>${binding("transfer")}</kbd></p>
    <p>${text("keybinding.instant.name")} <kbd>${binding("instant")}</kbd></p>
    <p>${text("setting.wallMode.name")} · ${text("walls." + setting("wallMode"))}</p>
    <p class="hint">${text(!setting("tokenWarpEnable") ? "panel.off" : isExcluded(canvas.scene) ? "panel.excluded" : "panel.on")}</p>
  </fieldset>
  <details><summary>${text("setting.indicators.name")}</summary>
    <div class="vt-options">${indicatorFields(indicatorOptions())}</div>
  </details>`;
  const result = await foundry.applications.api.DialogV2.wait({
    id: "vision-toolkit-panel",
    position: { width: 540 },
    window: { title: "Vision Toolkit" },
    content,
    render: renderPanel,
    buttons: [
      { action: "transfer", icon: "fa-solid fa-stairs", label: text("transfer.title") },
      { action: "scenes", label: text("panel.scenes") },
      { action: "close", label: "Close", default: true },
    ],
  });
  if (result === "transfer") startTransfer();
  if (result === "scenes") await selectScenes();
}

async function selectScenes() {
  const select = document.createElement("select");
  select.name = "scenes";
  select.multiple = true;
  select.size = Math.min(10, Math.max(3, game.scenes.size));
  const existing = new Set(
    setting("tokenWarpExcludedScenes")
      .split(";")
      .map((id) => id.trim())
      .filter(Boolean),
  );
  for (const scene of game.scenes.contents.slice().sort((a, b) => a.name.localeCompare(b.name))) {
    const option = new Option(scene.name, scene.id);
    option.defaultSelected = isExcluded(scene);
    select.add(option);
    existing.delete(scene.id);
    existing.delete(scene.uuid);
  }
  const picked = await foundry.applications.api.DialogV2.wait({
    id: "vision-toolkit-scenes",
    window: { title: text("panel.scenes") },
    content: `<p>${text("panel.select")}</p>${select.outerHTML}`,
    buttons: [
      {
        action: "save",
        label: "Save",
        callback: (_event, button) => Array.from(button.form.elements.scenes.selectedOptions, (o) => o.value),
      },
      { action: "cancel", label: "Cancel" },
    ],
  });
  if (Array.isArray(picked))
    await game.settings.set(MODULE_ID, "tokenWarpExcludedScenes", [...picked, ...existing].join(";"));
}

export function addGmTools(controls) {
  const tools = controls.tokens?.tools;
  if (!tools) return;
  for (const [name, title, icon, onChange] of [
    ["visionToolkit", "Vision Toolkit", "fa-solid fa-sliders", openPanel],
    [
      "visionPerspective",
      text("perspective.title") + " · " + binding("perspective"),
      "fa-solid fa-user-group",
      startPerspective,
    ],
    ["visionTransfer", text("transfer.title") + " · " + binding("transfer"), "fa-solid fa-stairs", startTransfer],
  ]) {
    tools[name] = { name, title, icon, button: true, order: Object.keys(tools).length + 1, onChange };
  }
}
