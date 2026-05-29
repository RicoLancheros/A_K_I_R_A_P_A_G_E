// input.js — capa de input unificada. Emite ACCIONES abstractas, no teclas:
//   JUMP, DUCK_DOWN, DUCK_UP, CONFIRM, CANCEL.
// Teclado siempre activo. El touch (gestos) se enciende solo durante el runner
// para no interferir con los botones DOM de los menús.

const listeners = new Map(); // accion -> Set<callback>

function emit(action) {
  const set = listeners.get(action);
  if (set) for (const cb of set) cb();
}

/** Suscribe un callback a una acción. Devuelve función para desuscribir. */
export function on(action, cb) {
  if (!listeners.has(action)) listeners.set(action, new Set());
  listeners.get(action).add(cb);
  return () => off(action, cb);
}

export function off(action, cb) {
  listeners.get(action)?.delete(cb);
}

// ---- Teclado (global) ----
function onKeyDown(e) {
  switch (e.code) {
    case "Space":
    case "ArrowUp":
    case "KeyW":
      if (!e.repeat) emit("JUMP");
      e.preventDefault();
      break;
    case "ArrowDown":
    case "KeyS":
      if (!e.repeat) emit("DUCK_DOWN");
      e.preventDefault();
      break;
    case "Enter":
      emit("CONFIRM");
      break;
    case "Escape":
      emit("CANCEL");
      break;
  }
}

function onKeyUp(e) {
  if (e.code === "ArrowDown" || e.code === "KeyS") emit("DUCK_UP");
}

let installed = false;
export function initInput() {
  if (installed) return;
  installed = true;
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
}

// ---- Touch (gestos): tap = JUMP, deslizar abajo (mantener) = DUCK ----
let touchStartY = 0;
let touchStartT = 0;
let ducking = false;
const SWIPE_UMBRAL = 36; // px lógicos para considerar "deslizar abajo"
const TAP_MS = 250;

function onTouchStart(e) {
  const t = e.changedTouches[0];
  touchStartY = t.clientY;
  touchStartT = performance.now();
  ducking = false;
}

function onTouchMove(e) {
  const t = e.changedTouches[0];
  if (!ducking && t.clientY - touchStartY > SWIPE_UMBRAL) {
    ducking = true;
    emit("DUCK_DOWN");
  }
  e.preventDefault();
}

function onTouchEnd(e) {
  const dt = performance.now() - touchStartT;
  if (ducking) {
    emit("DUCK_UP");
  } else if (dt < TAP_MS) {
    emit("JUMP");
  }
  ducking = false;
}

let touchEl = null;
/** Enciende los gestos táctiles sobre un elemento (la zona del runner). */
export function enableTouch(el) {
  disableTouch();
  touchEl = el;
  el.addEventListener("touchstart", onTouchStart, { passive: false });
  el.addEventListener("touchmove", onTouchMove, { passive: false });
  el.addEventListener("touchend", onTouchEnd, { passive: false });
}

export function disableTouch() {
  if (!touchEl) return;
  touchEl.removeEventListener("touchstart", onTouchStart);
  touchEl.removeEventListener("touchmove", onTouchMove);
  touchEl.removeEventListener("touchend", onTouchEnd);
  touchEl = null;
}
