import { MODULE_ID } from "./constants.js";
import { indicatorOptions } from "./settings.js";

const icons = { level: "stairs", instant: "bolt", wall: "block-brick", blocked: "lock", arrival: "check" };
const active = new Set();
const preview = new Map();
const drag = new Set();
const pending = new WeakMap();
let frame;
const text = (key, data = {}) => game.i18n.format(`${MODULE_ID}.indicator.${key}`, data);

export function indicatorsEnabled() {
  return game.user.isGM && globalThis.canvas?.ready && indicatorOptions().enabled;
}

function route(token, from, to) {
  if (from.level === to.level) return text("instant");
  const scene = token.parent;
  return text("route", {
    from: scene.levels.get(from.level)?.name ?? "",
    to: scene.levels.get(to.level)?.name ?? "",
    elevation: to.elevation,
    units: scene.grid.units,
  });
}

// Render only while markers exist. Follow the actual canvas transform, including animated pan and zoom.
function draw() {
  frame = undefined;
  const labels = [];
  for (const marker of active) {
    const { token, point, node, badge } = marker;
    if (!canvas.ready || !game.user.isGM || token.parent !== canvas.scene || marker.level !== canvas.level?.id) {
      marker.remove();
      continue;
    }
    const { x, y } = canvas.clientCoordinatesFromCanvas(token.getCenterPoint(point));
    const { width, height } = token.getSize();
    const scale = canvas.stage.scale.x;
    // Keep adjacent group labels readable. Measure only when their text changes.
    marker.labelWidth ??= badge.offsetWidth;
    marker.labelHeight ??= badge.offsetHeight;
    const half = marker.labelWidth / 2;
    const left = Math.min(innerWidth - 4 - half, Math.max(4 + half, x));
    const offset = (height * scale) / 2 + 10;
    let top = y - offset - marker.labelHeight;
    for (const other of labels) {
      if (Math.abs(other.x - left) < half + other.half + 4 && Math.abs(other.top - top) < marker.labelHeight + 4)
        top = other.top - marker.labelHeight - 4;
    }
    if (top < 0) top = y + offset;
    labels.push({ x: left, half, top });
    badge.style.transform = `translate(calc(-50% + ${left - x}px), ${top - y + offset + marker.labelHeight}px)`;
    node.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
    node.style.width = `${width * scale}px`;
    node.style.height = `${height * scale}px`;
  }
  if (active.size) frame = requestAnimationFrame(draw);
}

function markerFor(token, point, { ghost = false, arrived = false, temporary = false } = {}) {
  const options = indicatorOptions();
  const node = document.createElement("div");
  node.className = "vision-toolkit-marker";
  node.dataset.tokenId = token.id;
  node.style.opacity = options.opacity / 100;
  node.style.setProperty("--vt-arrival", options.arrival);
  node.style.setProperty("--vt-duration", options.duration + "ms");
  clearFeedback(token);
  if (ghost) {
    // A flat image has no TokenDocument, vision source, light or exploration history.
    const image = document.createElement("img");
    image.alt = "";
    image.draggable = false;
    image.className = "vt-ghost";
    image.src = token.texture.src;
    image.addEventListener("error", () => image.remove(), { once: true });
    node.append(image);
  }
  const badge = document.createElement("span");
  const icon = document.createElement("i");
  icon.setAttribute("aria-hidden", "true");
  const label = document.createTextNode("");
  badge.append(icon, label);
  node.append(badge);
  if (arrived) {
    node.classList.add("vt-arrived");
    node.classList.toggle("vt-pulse", options.animate);
    const check = document.createElement("i");
    check.className = "fa-solid fa-check";
    check.setAttribute("aria-label", text("arrival"));
    node.append(check);
  }
  const marker = {
    node,
    badge,
    token,
    point,
    level: canvas.level.id,
    update(position, kind, message = text(kind)) {
      marker.point = position;
      if (node.dataset.vtIndicator === kind && label.data === message) return;
      node.dataset.vtIndicator = kind;
      marker.labelWidth = undefined;
      marker.labelHeight = undefined;
      node.style.setProperty("--vt-color", options[kind]);
      icon.className = "fa-solid fa-" + icons[kind];
      label.data = message;
      if (!node.isConnected) document.body.append(node);
    },
    remove() {
      clearTimeout(marker.timer);
      active.delete(marker);
      node.remove();
      if (!active.size) {
        cancelAnimationFrame(frame);
        frame = undefined;
      }
    },
  };
  active.add(marker);
  if (temporary) marker.timer = setTimeout(marker.remove, options.duration);
  frame ??= requestAnimationFrame(draw);
  return marker;
}

export function previewTransfer(placements, { ghost = false, invalid = false } = {}) {
  if (!indicatorsEnabled()) return;
  for (const { token, origin, destination } of placements) {
    const point = ghost ? destination : origin;
    const marker = preview.get(token) ?? markerFor(token, point, { ghost });
    preview.set(token, marker);
    const kind = origin.level === destination.level ? "instant" : "level";
    if (invalid) marker.update(point, "blocked", text("bounds"));
    else marker.update(point, kind, route(token, origin, destination));
  }
}

export function clearPreview() {
  for (const marker of preview.values()) marker.remove();
  preview.clear();
}

function clearFeedback(token) {
  for (const marker of active) {
    if (marker.token === token && marker.timer) marker.remove();
  }
}

export function feedback(token, kind, message, point = token) {
  if (!indicatorsEnabled() || token.parent !== canvas.scene || point.level !== canvas.level.id) return;
  const marker = markerFor(token, point, { arrived: kind !== "blocked", temporary: true });
  marker.update(point, kind, message);
}

export function showDrag(clones) {
  clearDrag();
  if (!clones?.length || !indicatorsEnabled()) return;
  for (const clone of clones) {
    const marker = markerFor(clone._original.document, clone.document);
    marker.update(clone.document, "instant");
    drag.add(marker);
  }
}

export function clearDrag() {
  for (const marker of drag) marker.remove();
  drag.clear();
}

// Pair only this GM's pre-move decision with the matching accepted movement. A veto has no arrival.
export function noteMovement(token, movement, kind) {
  if (indicatorsEnabled()) pending.set(token, { id: movement.id, kind });
}

export function registerIndicators() {
  Hooks.on("moveToken", (token, movement, operation, user) => {
    clearFeedback(token);
    const decision = pending.get(token);
    if (!decision || decision.id !== movement.id || !user.isSelf) return;
    pending.delete(token);
    if (operation.animate !== false) return;
    const message = decision.kind === "level" ? route(token, movement.origin, token) : undefined;
    feedback(token, decision.kind, message);
  });
  Hooks.on("deleteToken", (token) => {
    for (const marker of active) if (marker.token === token) marker.remove();
    pending.delete(token);
  });
  Hooks.on("canvasTearDown", () => {
    clearDrag();
    clearPreview();
    for (const marker of active) marker.remove();
  });
}
