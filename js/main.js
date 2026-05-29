// main.js — arranque del juego.
// Inicializa viewport (lienzo 4:3 + letterbox), input, audio y el SceneManager
// con el flujo room → transition → battle → end.

import { initViewport } from "./core/viewport.js";
import { initInput } from "./core/input.js";
import { register as registerAudio } from "./core/audio.js";
import { SceneManager } from "./core/sceneManager.js";
import { preloadImages, waitFonts } from "./core/assets.js";

import { roomScene } from "./scenes/roomScene.js";
import { transitionScene } from "./scenes/transitionScene.js";
import { battleScene } from "./scenes/battleScene.js";
import { endScene } from "./scenes/endScene.js";

const gameEl = document.getElementById("game");

initViewport(gameEl);
initInput();

// Pistas de audio (placeholders; el creador suelta los archivos luego)
registerAudio("bgm_cuarto");
registerAudio("bgm_batalla");
registerAudio("sfx_cofre");
registerAudio("sfx_golpe");
registerAudio("sfx_accion_ok");
registerAudio("sfx_salto");

const sm = new SceneManager(gameEl);
sm.register("room", roomScene);
sm.register("transition", transitionScene);
sm.register("battle", battleScene);
sm.register("end", endScene);

// Debug: ?to=room|battle|end para saltar de escena al cargar (temporal)
const params = new URLSearchParams(location.search);
const startScene = params.get("to") || "room";
const startPayload =
  startScene === "battle" ? { maskIndex: Number(params.get("mask") || 0) } : {};

// Precarga lo esencial y arranca
(async () => {
  await Promise.all([
    preloadImages(["images/fondos/background.png", "images/personajes/dependencia.png"]),
    waitFonts(),
  ]);
  sm.goTo(startScene, startPayload);
})();

window.__akira = { sm };
