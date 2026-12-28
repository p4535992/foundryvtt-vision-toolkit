import { MODULE_ID } from "./constants.js";
import { setting } from "./settings.js";
import { isIgnoring, toggleIgnoreVision } from "./ignore-vision-helpers.js";
import { isExcluded } from "./token-movement.js";
import { startTransfer } from "./token-transfer.js";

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

function renderPanel(_event, dialog) {
  const form = dialog.element.querySelector("form");
  form.addEventListener("input", ({ target }) => {
    if (target.type === "range") target.nextElementSibling.value = target.value + "%";
  });
  form.addEventListener("change", ({ target }) => {
    if (target.name === "ignoreVision") {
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
  </fieldset>
  <fieldset><legend>${text("panel.movement")}</legend>
    <p>${text("transfer.title")} <kbd>${binding("transfer")}</kbd></p>
    <p>${text("keybinding.instant.name")} <kbd>${binding("instant")}</kbd></p>
    <p>${text("setting.wallMode.name")} · ${text("walls." + setting("wallMode"))}</p>
    <p class="hint">${text(!setting("tokenWarpEnable") ? "panel.off" : isExcluded(canvas.scene) ? "panel.excluded" : "panel.on")}</p>
  </fieldset>`;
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
    ["visionTransfer", text("transfer.title") + " · " + binding("transfer"), "fa-solid fa-stairs", startTransfer],
  ]) {
    tools[name] = { name, title, icon, button: true, order: Object.keys(tools).length + 1, onChange };
  }
}
