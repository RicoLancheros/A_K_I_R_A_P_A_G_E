// transitionScene.js — transición placeholder (fade + glitch) entre escenas.
// payload = { to: "<escena>", payload: <datos para la siguiente> }

export const transitionScene = {
  el: null,
  timer: 0,

  enter(payload, sm) {
    const el = document.createElement("div");
    el.className = "scene transition";
    el.innerHTML = `<div class="transition__glitch"></div>`;
    sm.root.appendChild(el);
    this.el = el;

    const DUR = 850; // ms
    this.timer = setTimeout(() => {
      sm.goTo(payload.to, payload.payload ?? {});
    }, DUR);
  },

  exit() {
    clearTimeout(this.timer);
    this.el?.remove();
    this.el = null;
  },
};
