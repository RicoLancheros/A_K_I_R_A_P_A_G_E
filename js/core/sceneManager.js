// sceneManager.js — máquina de estados de escenas.
// Flujo del juego: room → transition → battle → end → room.
// Cada escena implementa { enter(payload, sm), exit() } y opcionalmente
// update(dt)/render() (solo el runner necesita loop; las demás son event-driven en DOM).

export class SceneManager {
  /** @param {HTMLElement} root - contenedor donde se montan las escenas (#game) */
  constructor(root) {
    this.root = root;
    this.scenes = new Map();
    this.current = null;
    this.currentName = null;
  }

  /** Registra una escena bajo un nombre. */
  register(name, scene) {
    this.scenes.set(name, scene);
    return this;
  }

  /** Cambia de escena, pasando un payload opcional a la nueva. */
  goTo(name, payload) {
    const next = this.scenes.get(name);
    if (!next) throw new Error(`SceneManager: escena no encontrada "${name}"`);

    if (this.current && typeof this.current.exit === "function") {
      this.current.exit();
    }
    this.current = next;
    this.currentName = name;
    if (typeof next.enter === "function") {
      next.enter(payload ?? {}, this);
    }
    return next;
  }
}
