// audio.js — wrapper de audio. PLACEHOLDER hasta que lleguen las pistas del álbum.
// Por políticas de autoplay, no suena hasta el primer gesto del usuario
// (el click del cofre llama unlockAudio()).

let unlocked = false;
const tracks = new Map(); // id -> { src, el }

/** Desbloquea el audio tras el primer gesto del usuario. */
export function unlockAudio() {
  unlocked = true;
}

/** Registra una pista por id (el archivo puede no existir todavía). */
export function register(id, src) {
  tracks.set(id, { src, el: null });
}

export function play(id, { loop = false, volume = 1 } = {}) {
  if (!unlocked) {
    console.log("[audio] (bloqueado, falta gesto)", id);
    return;
  }
  const t = tracks.get(id);
  if (!t || !t.src) {
    // hook: aún sin asset; el creador soltará la pista y se registra en data
    console.log("[audio] placeholder play:", id);
    return;
  }
  try {
    if (!t.el) {
      t.el = new Audio(t.src);
    }
    t.el.loop = loop;
    t.el.volume = volume;
    t.el.currentTime = 0;
    t.el.play().catch(() => {});
  } catch {
    /* noop */
  }
}

export function stop(id) {
  const t = tracks.get(id);
  if (t?.el) {
    t.el.pause();
    t.el.currentTime = 0;
  } else {
    console.log("[audio] placeholder stop:", id);
  }
}
