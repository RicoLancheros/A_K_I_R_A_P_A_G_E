// roomScene.js — pantalla de inicio: cuarto oscuro POV + un cofre clickeable.
// Al activar el cofre: desbloquea el audio y va a la transición → batalla.

import { unlockAudio, play } from "../core/audio.js";

export const roomScene = {
  el: null,

  enter(_payload, sm) {
    const el = document.createElement("div");
    el.className = "scene room";

    el.innerHTML = `
      <img class="room__bg" src="images/fondos/background.png" alt="" draggable="false" />
      <div class="room__darken"></div>

      <button class="cofre" aria-label="Abrir el cofre">
        <svg viewBox="0 0 100 80" width="100" height="80" aria-hidden="true">
          <!-- cuerpo del cofre (placeholder) -->
          <rect x="8" y="34" width="84" height="40" fill="#1b1b1b" stroke="#cfcfcf" stroke-width="2"/>
          <!-- tapa -->
          <path d="M8 34 Q50 8 92 34 Z" fill="#232323" stroke="#cfcfcf" stroke-width="2"/>
          <!-- banda y cerradura -->
          <rect x="44" y="30" width="12" height="30" fill="#111" stroke="#cfcfcf" stroke-width="2"/>
          <circle cx="50" cy="46" r="4" fill="#cfcfcf"/>
        </svg>
        <span class="cofre__glow"></span>
      </button>

      <p class="room__hint">haz click en el cofre</p>
    `;

    const cofre = el.querySelector(".cofre");
    const activar = () => {
      cofre.disabled = true;
      unlockAudio(); // primer gesto: habilita el audio
      play("sfx_cofre");
      sm.goTo("transition", { to: "battle", payload: { maskIndex: 0 } });
    };
    cofre.addEventListener("click", activar);

    sm.root.appendChild(el);
    this.el = el;
    play("bgm_cuarto", { loop: true, volume: 0.6 });
  },

  exit() {
    this.el?.remove();
    this.el = null;
  },
};
