// viewport.js — escala el lienzo lógico (640x480) a la ventana manteniendo 4:3,
// centrado, con barras negras (letterbox). Las escenas SIEMPRE trabajan en
// coordenadas 640x480; el escalado es puramente visual.

import { config } from "../data/config.js";

const { BASE_W, BASE_H } = config;
let gameEl = null;

function applyScale() {
  if (!gameEl) return;
  const scale = Math.min(window.innerWidth / BASE_W, window.innerHeight / BASE_H);
  // se centra con translate(-50%,-50%) y luego se escala
  gameEl.style.transform = `translate(-50%, -50%) scale(${scale})`;
}

/**
 * Inicializa el escalado del lienzo.
 * @param {HTMLElement} el - el contenedor #game (640x480 lógicos)
 */
export function initViewport(el) {
  gameEl = el;
  window.addEventListener("resize", applyScale);
  window.addEventListener("orientationchange", applyScale);
  applyScale();
}

/** Escala actual (px de pantalla por px lógico). Útil para mapear input a coordenadas. */
export function getScale() {
  return Math.min(window.innerWidth / BASE_W, window.innerHeight / BASE_H);
}
