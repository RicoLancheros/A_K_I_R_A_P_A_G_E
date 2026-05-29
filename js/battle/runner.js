// runner.js — minijuego de esquivar estilo "dino de Google" (Canvas).
// Corre durante el turno de la máscara. El jugador salta/se agacha vía la capa
// de input. Devuelve el número de golpes recibidos.
//
// runRunner(canvas, { mask, mood }) -> Promise<number golpes>

import { config } from "../data/config.js";
import { on, enableTouch, disableTouch } from "../core/input.js";

const R = config.RUNNER;

export function runRunner(canvas, { mask, mood }) {
  return new Promise((resolve) => {
    const ctx = canvas.getContext("2d");
    canvas.width = config.BASE_W;
    canvas.height = config.BASE_H;

    const moodMult = (mask.runner.moodMultiplicadores ?? config.MOOD_MULT)[mood] ?? 1;
    const speed = mask.runner.velocidadBase * moodMult; // px/s
    const duracion = mask.runner.duracionSeg; // s
    const tipos = mask.runner.obstaculos ?? [];

    // --- estado del jugador ---
    const player = {
      x: R.PLAYER_X,
      y: R.SUELO_Y - R.PLAYER_H, // top
      vy: 0,
      ducking: false,
      get h() {
        return this.ducking ? R.PLAYER_H_AGACHADO : R.PLAYER_H;
      },
      get top() {
        // al agacharse, el cuerpo baja para seguir tocando el suelo
        return this.ducking ? R.SUELO_Y - R.PLAYER_H_AGACHADO : this.y;
      },
    };
    const onGround = () => player.y >= R.SUELO_Y - R.PLAYER_H - 0.5;

    // --- obstáculos ---
    const obstaculos = [];
    let tNextSpawn = 0.6; // primer obstáculo

    function spawn() {
      if (tipos.length === 0) return;
      const t = tipos[Math.floor(Math.random() * tipos.length)];
      if (t.accion === "agacharse") {
        const o = R.OBST_AEREO;
        obstaculos.push({
          x: config.BASE_W + 10,
          y: R.SUELO_Y - o.alturaSobreSuelo - o.h,
          w: o.w,
          h: o.h,
          tipo: "aereo",
          hit: false,
        });
      } else {
        const o = R.OBST_BAJO;
        obstaculos.push({
          x: config.BASE_W + 10,
          y: R.SUELO_Y - o.h,
          w: o.w,
          h: o.h,
          tipo: "bajo",
          hit: false,
        });
      }
      const sep = lerp(0.9, 2.2, Math.random()); // segundos entre spawns (placeholder)
      tNextSpawn = sep;
    }

    // --- input ---
    const offJump = on("JUMP", () => {
      if (onGround()) player.vy = R.IMPULSO_SALTO;
    });
    const offDuckDown = on("DUCK_DOWN", () => (player.ducking = true));
    const offDuckUp = on("DUCK_UP", () => (player.ducking = false));
    enableTouch(canvas);

    // --- loop ---
    let golpes = 0;
    let elapsed = 0;
    let last = performance.now();
    let raf = 0;
    let flash = 0;

    function frame(now) {
      const dt = Math.min(0.05, (now - last) / 1000); // clamp anti-saltos
      last = now;
      elapsed += dt;

      // física del salto
      player.vy += R.GRAVEDAD * dt;
      player.y += player.vy * dt;
      if (player.y > R.SUELO_Y - R.PLAYER_H) {
        player.y = R.SUELO_Y - R.PLAYER_H;
        player.vy = 0;
      }

      // spawn
      tNextSpawn -= dt;
      if (tNextSpawn <= 0) spawn();

      // mover + colisión
      const pBox = { x: player.x, y: player.top, w: R.PLAYER_W, h: player.h };
      for (const o of obstaculos) {
        o.x -= speed * dt;
        if (!o.hit && aabb(pBox, o)) {
          o.hit = true;
          golpes++;
          flash = 0.18;
        }
      }
      // limpiar fuera de pantalla
      for (let i = obstaculos.length - 1; i >= 0; i--) {
        if (obstaculos[i].x + obstaculos[i].w < -20) obstaculos.splice(i, 1);
      }

      if (flash > 0) flash -= dt;

      draw();

      if (elapsed >= duracion) {
        cleanup();
        resolve(golpes);
        return;
      }
      raf = requestAnimationFrame(frame);
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // fondo
      ctx.fillStyle = "#0a0a0a";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // suelo
      ctx.strokeStyle = "#cfcfcf";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, R.SUELO_Y + 1);
      ctx.lineTo(canvas.width, R.SUELO_Y + 1);
      ctx.stroke();

      // jugador
      ctx.fillStyle = flash > 0 ? "#ff5a5a" : "#e8e8e8";
      ctx.fillRect(player.x, player.top, R.PLAYER_W, player.h);
      // cabecita
      ctx.fillRect(player.x + 6, player.top - 8, R.PLAYER_W - 12, 8);

      // obstáculos
      for (const o of obstaculos) {
        ctx.fillStyle = o.tipo === "aereo" ? "#9a9a9a" : "#e8e8e8";
        ctx.fillRect(o.x, o.y, o.w, o.h);
      }

      // HUD del runner
      ctx.fillStyle = "rgba(232,232,232,.85)";
      ctx.font = "20px VT323, monospace";
      ctx.textAlign = "left";
      ctx.fillText(`golpes: ${golpes}`, 12, 26);
      ctx.textAlign = "right";
      ctx.fillText("SALTA / AGÁCHATE", canvas.width - 12, 26);

      // barra de tiempo restante
      const tw = canvas.width - 24;
      const frac = 1 - elapsed / duracion;
      ctx.fillStyle = "rgba(255,255,255,.2)";
      ctx.fillRect(12, 34, tw, 4);
      ctx.fillStyle = "#e8e8e8";
      ctx.fillRect(12, 34, tw * Math.max(0, frac), 4);
    }

    function cleanup() {
      cancelAnimationFrame(raf);
      offJump();
      offDuckDown();
      offDuckUp();
      disableTouch();
    }

    raf = requestAnimationFrame(frame);
  });
}

function aabb(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}
function lerp(a, b, t) {
  return a + (b - a) * t;
}
