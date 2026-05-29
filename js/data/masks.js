// masks.js — MODELO DE DATOS de las 7 máscaras (data-driven).
// Lista canónica = GAME_DESIGN §5 (mascaras.png es borrador viejo, se ignora).
// Orden de pelea: amae → arashi → marceline → sabishii → adri → gomen → AKIRA.
//
// amae está TOTALMENTE definida (rebanada vertical). Las otras 6 usan la MISMA
// estructura con valores placeholder + // TODO (diálogos, winCondition, patrones).
// Los números base viven en config.js; aquí se referencian o se ajustan puntualmente.

import { config } from "./config.js";

const R = config.RUNNER;

// patrón de obstáculos placeholder reutilizable (saltar / agacharse alternados)
const patronBasico = [
  { tipo: "bajo", accion: "saltar", sepMin: 1.2, sepMax: 2.0 },
  { tipo: "aereo", accion: "agacharse", sepMin: 1.6, sepMax: 2.4 },
];

export const masks = [
  // ===== 1) amae — dependencia (REBANADA VERTICAL, completa) =====
  {
    id: "amae",
    orden: 1,
    nombre: "amae", // lo que ve el jugador (no revela el concepto)
    conceptoCorrecto: "dependencia", // acción 1:1 que la calma
    sprite: "images/personajes/dependencia.png",

    hp: 100, // HP si se vence atacando (placeholder, tunear)
    winCondition: "ambas", // "atacar" | "accionCorrecta" | "ambas"

    dialogos: {
      intro: "amae se acerca. No te mira a los ojos; te mira las manos, esperando que la sostengas.",
      preguntar: [
        "—¿Quién serás cuando no haya nadie que te cargue?",
        "—Si te suelto, ¿sigues existiendo?",
      ],
      gritar: ["amae se encoge, pero se aferra más fuerte a tu brazo."],
      llorar: ["amae llora contigo. Por un momento, no sabes de quién son las lágrimas."],
      pistaAccion: "Sientes el peso de necesitarla. Quizá nombrar esa necesidad — la dependencia — la calme.",
      calma: "amae afloja el agarre. Por fin respira sin ti. (Se calma)",
      enojo: "amae se siente abandonada. Su miedo se vuelve filo. (Se enoja)",
      derrota: "amae se deshace en humo tibio. Pesabas menos de lo que creías.",
    },

    runner: {
      duracionSeg: R ? config.RUNNER_DURACION_SEG : 12,
      velocidadBase: config.RUNNER_VELOCIDAD_BASE,
      // TODO: patrón propio de amae (manos que salen del suelo, cadenas). Provisional.
      obstaculos: patronBasico,
      moodMultiplicadores: config.MOOD_MULT,
    },

    // daño por golpe según ánimo de la máscara
    reacciones: { danoCalmada: 3, danoNeutral: config.DANO_POR_GOLPE, danoEnojada: 12 },
  },

  // ===== 2) arashi — rendirse (placeholder) =====
  {
    id: "arashi",
    orden: 2,
    nombre: "arashi",
    conceptoCorrecto: "rendirse",
    sprite: "images/personajes/rendirse.png",
    hp: 100,
    winCondition: "atacar", // TODO: decidir
    dialogos: {
      intro: "TODO: intro de arashi (tormenta).",
      preguntar: ["TODO"],
      gritar: ["TODO"],
      llorar: ["TODO"],
      pistaAccion: "TODO: pista hacia 'rendirse'.",
      calma: "(arashi se calma)",
      enojo: "(arashi se enoja)",
      derrota: "TODO: derrota de arashi.",
    },
    runner: {
      duracionSeg: config.RUNNER_DURACION_SEG,
      velocidadBase: config.RUNNER_VELOCIDAD_BASE,
      obstaculos: patronBasico, // TODO: tormenta
      moodMultiplicadores: config.MOOD_MULT,
    },
    reacciones: { danoCalmada: 3, danoNeutral: config.DANO_POR_GOLPE, danoEnojada: 12 },
  },

  // ===== 3) marceline — problema (placeholder) =====
  {
    id: "marceline",
    orden: 3,
    nombre: "marceline",
    conceptoCorrecto: "problema",
    sprite: "images/personajes/problema.png",
    hp: 100,
    winCondition: "ambas", // TODO
    dialogos: {
      intro: "TODO: intro de marceline. (¿persona real? definir guion)",
      preguntar: ["TODO"],
      gritar: ["TODO"],
      llorar: ["TODO"],
      pistaAccion: "TODO: pista hacia 'problema'.",
      calma: "(marceline se calma)",
      enojo: "(marceline se enoja)",
      derrota: "TODO",
    },
    runner: {
      duracionSeg: config.RUNNER_DURACION_SEG,
      velocidadBase: config.RUNNER_VELOCIDAD_BASE,
      obstaculos: patronBasico, // TODO: muros que se acumulan
      moodMultiplicadores: config.MOOD_MULT,
    },
    reacciones: { danoCalmada: 3, danoNeutral: config.DANO_POR_GOLPE, danoEnojada: 12 },
  },

  // ===== 4) sabishii — soledad (placeholder) =====
  {
    id: "sabishii",
    orden: 4,
    nombre: "sabishii",
    conceptoCorrecto: "soledad",
    sprite: "images/personajes/soledad.png",
    hp: 100,
    winCondition: "accionCorrecta", // TODO
    dialogos: {
      intro: "TODO: intro de sabishii (soledad).",
      preguntar: ["TODO"],
      gritar: ["TODO"],
      llorar: ["TODO"],
      pistaAccion: "TODO: pista hacia 'soledad'.",
      calma: "(sabishii se calma)",
      enojo: "(sabishii se enoja)",
      derrota: "TODO",
    },
    runner: {
      duracionSeg: config.RUNNER_DURACION_SEG,
      velocidadBase: config.RUNNER_VELOCIDAD_BASE,
      obstaculos: patronBasico, // TODO: huecos en el suelo
      moodMultiplicadores: config.MOOD_MULT,
    },
    reacciones: { danoCalmada: 3, danoNeutral: config.DANO_POR_GOLPE, danoEnojada: 12 },
  },

  // ===== 5) adri — diálogo (placeholder) =====
  {
    id: "adri",
    orden: 5,
    nombre: "adri",
    conceptoCorrecto: "dialogo",
    sprite: "images/personajes/dialogo.png",
    hp: 100,
    winCondition: "accionCorrecta", // TODO
    dialogos: {
      intro: "TODO: intro de adri. (¿persona real? definir guion)",
      preguntar: ["TODO"],
      gritar: ["TODO"],
      llorar: ["TODO"],
      pistaAccion: "TODO: pista hacia 'diálogo'.",
      calma: "(adri se calma)",
      enojo: "(adri se enoja)",
      derrota: "TODO",
    },
    runner: {
      duracionSeg: config.RUNNER_DURACION_SEG,
      velocidadBase: config.RUNNER_VELOCIDAD_BASE,
      obstaculos: patronBasico, // TODO: palabras que vuelan
      moodMultiplicadores: config.MOOD_MULT,
    },
    reacciones: { danoCalmada: 3, danoNeutral: config.DANO_POR_GOLPE, danoEnojada: 12 },
  },

  // ===== 6) gomen — culpa (placeholder) =====
  {
    id: "gomen",
    orden: 6,
    nombre: "gomen",
    conceptoCorrecto: "culpa",
    sprite: "images/personajes/culpa.png",
    hp: 100,
    winCondition: "ambas", // TODO
    dialogos: {
      intro: "TODO: intro de gomen (culpa).",
      preguntar: ["TODO"],
      gritar: ["TODO"],
      llorar: ["TODO"],
      pistaAccion: "TODO: pista hacia 'culpa'.",
      calma: "(gomen se calma)",
      enojo: "(gomen se enoja)",
      derrota: "TODO",
    },
    runner: {
      duracionSeg: config.RUNNER_DURACION_SEG,
      velocidadBase: config.RUNNER_VELOCIDAD_BASE,
      obstaculos: patronBasico, // TODO: obstáculos que regresan
      moodMultiplicadores: config.MOOD_MULT,
    },
    reacciones: { danoCalmada: 3, danoNeutral: config.DANO_POR_GOLPE, danoEnojada: 12 },
  },

  // ===== 7) AKIRA — muerte (JEFE FINAL, sprite placeholder) =====
  {
    id: "AKIRA",
    orden: 7,
    nombre: "AKIRA",
    conceptoCorrecto: "muerte",
    sprite: "images/placeholders/akira.png", // PLACEHOLDER (falta sprite del jefe)
    hp: 160,
    winCondition: "ambas", // TODO
    dialogos: {
      intro: "TODO: intro de AKIRA (la cara real).",
      preguntar: ["TODO"],
      gritar: ["TODO"],
      llorar: ["TODO"],
      pistaAccion: "TODO: pista hacia 'muerte'.",
      calma: "(AKIRA se calma)",
      enojo: "(AKIRA se enoja)",
      derrota: "TODO: final.",
    },
    runner: {
      duracionSeg: config.RUNNER_DURACION_SEG + 4,
      velocidadBase: config.RUNNER_VELOCIDAD_BASE + 40,
      obstaculos: patronBasico, // TODO: mezcla de todos los patrones
      moodMultiplicadores: config.MOOD_MULT,
    },
    reacciones: { danoCalmada: 5, danoNeutral: 12, danoEnojada: 18 },
  },
];

/** Devuelve la máscara por índice de orden (0..6). */
export function getMask(index) {
  return masks[index] ?? masks[0];
}
