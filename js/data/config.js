// config.js — constantes globales de tuneo. TODO valor de balance vive aquí.
// Son placeholders razonables; ajustables sin tocar la lógica del juego.

export const config = {
  // --- Lienzo lógico (4:3) ---
  BASE_W: 640,
  BASE_H: 480,

  // --- Combate (placeholders, ajustables) ---
  HP_JUGADOR_INICIAL: 100, // el HP del jugador NO se recupera (ver GAME_DESIGN §9)
  DANO_POR_GOLPE: 8, // daño base por golpe del runner (se escala por mood)

  // --- Runner (estilo dino) ---
  RUNNER_DURACION_SEG: 12, // duración del segmento de esquivar
  RUNNER_VELOCIDAD_BASE: 240, // px/s del scroll de obstáculos

  // multiplicadores según el "ánimo" de la máscara (afectan velocidad/daño del runner)
  MOOD_MULT: {
    calmada: 0.6, // acertaste la acción correcta → más fácil
    neutral: 1.0,
    enojada: 1.4, // acción equivocada → más difícil ese turno
  },

  // --- Física/layout del runner (coordenadas lógicas 640x480) ---
  RUNNER: {
    SUELO_Y: 392, // línea del suelo
    PLAYER_X: 90, // posición horizontal fija del jugador
    PLAYER_W: 30,
    PLAYER_H: 46, // alto de pie
    PLAYER_H_AGACHADO: 24, // alto agachado
    GRAVEDAD: 2000, // px/s^2
    IMPULSO_SALTO: -680, // px/s (negativo = hacia arriba)
    OBST_BAJO: { w: 24, h: 42 }, // se salta
    OBST_AEREO: { w: 38, h: 22, alturaSobreSuelo: 34 }, // se esquiva agachándose
  },

  // --- Texto/diálogos ---
  TYPEWRITER_MS: 18, // ms por carácter en el efecto máquina de escribir
};
