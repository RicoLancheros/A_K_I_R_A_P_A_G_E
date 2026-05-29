// dialogue.js — efecto máquina de escribir para la caja de texto.
// typewriter(el, texto) -> Promise que resuelve al terminar. Un click/tecla
// completa el texto de golpe.

import { config } from "../data/config.js";

export function typewriter(el, texto, speed = config.TYPEWRITER_MS) {
  return new Promise((resolve) => {
    let i = 0;
    let done = false;
    let timer = 0;

    function cleanup() {
      clearTimeout(timer);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
    }
    function finish() {
      if (done) return;
      done = true;
      el.textContent = texto;
      cleanup();
      resolve();
    }
    function skip() {
      finish();
    }
    function tick() {
      if (done) return;
      el.textContent = texto.slice(0, ++i);
      if (i >= texto.length) finish();
      else timer = setTimeout(tick, speed);
    }

    el.textContent = "";
    window.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", skip);
    timer = setTimeout(tick, speed);
  });
}
