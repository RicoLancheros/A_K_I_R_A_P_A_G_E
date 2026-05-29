// endScene.js — pantalla de muerte / victoria. Por ahora (prototipo) ambas
// vuelven al cofre (ver GAME_DESIGN §9). Luego, victoria encadenará la
// siguiente máscara.

import { getMask } from "../data/masks.js";

export const endScene = {
  el: null,

  enter(payload, sm) {
    const result = payload.result || "death";
    const mask = getMask(payload.maskIndex ?? 0);

    let titulo, sub;
    if (result === "victory") {
      titulo = "MÁSCARA ROTA";
      sub =
        payload.via === "entendida"
          ? `Entendiste a ${mask.nombre}. No la venciste: la soltaste.`
          : `Venciste a ${mask.nombre} a golpes. El silencio que queda no se siente a victoria.`;
    } else {
      titulo = "MUERTE";
      sub = `${mask.nombre} pudo más. Vuelves al principio.`;
    }

    const el = document.createElement("div");
    el.className = `scene end end--${result}`;
    el.innerHTML = `
      <div class="end__box">
        <h1 class="end__title">${titulo}</h1>
        <p class="end__sub">${sub}</p>
        <button class="btn end__btn">volver al cofre</button>
      </div>
    `;
    sm.root.appendChild(el);
    this.el = el;

    el.querySelector(".end__btn").addEventListener("click", () => sm.goTo("room"));
  },

  exit() {
    this.el?.remove();
    this.el = null;
  },
};
