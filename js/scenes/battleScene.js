// battleScene.js — orquesta la pelea por turnos (UI en DOM) contra una máscara.
// Integra el motor de turnos: TURNO_JUGADOR (Atacar/Dialogar/Acción) →
// resolver acción (ajusta el "ánimo") → TURNO_MÁSCARA (runner) → CHECK.

import { config } from "../data/config.js";
import { getMask } from "../data/masks.js";
import { actions } from "../data/actions.js";
import { runRunner } from "../battle/runner.js";
import { typewriter } from "../battle/dialogue.js";
import { play, stop } from "../core/audio.js";

const DANO_ATAQUE = 24; // daño del jugador por Atacar (placeholder, tunear)

export const battleScene = {
  el: null,

  enter(payload, sm) {
    const mask = getMask(payload.maskIndex ?? 0);
    const maskIndex = payload.maskIndex ?? 0;
    const atacable = mask.winCondition !== "accionCorrecta";

    const state = {
      maskHP: mask.hp,
      playerHP: config.HP_JUGADOR_INICIAL,
      mood: "neutral",
      understood: false,
      busy: false,
    };

    const el = document.createElement("div");
    el.className = "scene battle";
    el.innerHTML = `
      <div class="battle__stage">
        <img class="battle__boss" src="${mask.sprite}" alt="${mask.nombre}" draggable="false" />
        <div class="battle__bossfallback" hidden>${mask.nombre}</div>
      </div>

      <div class="battle__hud">
        <div class="hpbar hpbar--player">
          <span class="hpbar__label">TÚ</span>
          <div class="hpbar__track"><div class="hpbar__fill" data-fill="player"></div></div>
        </div>
        <div class="hpbar hpbar--mask" ${atacable ? "" : "hidden"}>
          <span class="hpbar__label">${mask.nombre}</span>
          <div class="hpbar__track"><div class="hpbar__fill" data-fill="mask"></div></div>
        </div>
      </div>

      <div class="battle__msg" data-msg></div>

      <div class="battle__menu" data-menu>
        <button class="btn" data-act="atacar">Atacar</button>
        <button class="btn" data-act="dialogar">Dialogar</button>
        <button class="btn" data-act="accion">Acción</button>
      </div>

      <div class="battle__submenu" data-submenu hidden></div>

      <canvas class="battle__runner" data-runner hidden></canvas>
    `;

    sm.root.appendChild(el);
    this.el = el;

    // refs
    const msgEl = el.querySelector("[data-msg]");
    const menuEl = el.querySelector("[data-menu]");
    const submenuEl = el.querySelector("[data-submenu]");
    const runnerCanvas = el.querySelector("[data-runner]");
    const bossImg = el.querySelector(".battle__boss");
    const bossFallback = el.querySelector(".battle__bossfallback");
    bossImg.addEventListener("error", () => {
      bossImg.hidden = true;
      bossFallback.hidden = false;
    });

    const fills = {
      player: el.querySelector('[data-fill="player"]'),
      mask: el.querySelector('[data-fill="mask"]'),
    };
    function updateHP() {
      fills.player.style.width =
        Math.max(0, (state.playerHP / config.HP_JUGADOR_INICIAL) * 100) + "%";
      if (fills.mask)
        fills.mask.style.width = Math.max(0, (state.maskHP / mask.hp) * 100) + "%";
    }
    updateHP();

    // --- helpers ---
    const say = (txt) => typewriter(msgEl, txt);

    function setMenu(visible) {
      menuEl.hidden = !visible;
      submenuEl.hidden = true;
      submenuEl.innerHTML = "";
    }

    function danoPorMood() {
      const r = mask.reacciones;
      if (state.mood === "calmada") return r.danoCalmada;
      if (state.mood === "enojada") return r.danoEnojada;
      return r.danoNeutral;
    }

    function playerTurn() {
      state.busy = false;
      setMenu(true);
    }

    function openSubmenu(items) {
      submenuEl.innerHTML = "";
      for (const it of items) {
        const b = document.createElement("button");
        b.className = "btn btn--sub";
        b.textContent = it.label;
        b.addEventListener("click", it.onClick);
        submenuEl.appendChild(b);
      }
      const back = document.createElement("button");
      back.className = "btn btn--back";
      back.textContent = "‹ volver";
      back.addEventListener("click", () => {
        submenuEl.hidden = true;
        submenuEl.innerHTML = "";
        menuEl.hidden = false;
      });
      submenuEl.appendChild(back);
      submenuEl.hidden = false;
      menuEl.hidden = true;
    }

    // --- turno de la máscara (runner) ---
    async function maskTurn() {
      menuEl.hidden = true;
      submenuEl.hidden = true;
      await say(`Turno de ${mask.nombre}. ¡Esquiva!`);
      runnerCanvas.hidden = false;
      const golpes = await runRunner(runnerCanvas, { mask, mood: state.mood });
      runnerCanvas.hidden = true;

      const dano = golpes * danoPorMood();
      state.playerHP = Math.max(0, state.playerHP - dano);
      updateHP();
      if (golpes > 0) {
        play("sfx_golpe");
        await say(`Recibes ${golpes} golpe(s). (-${dano} HP)`);
      } else {
        await say("Esquivas todo. Ni un rasguño.");
      }
      await checkEnd();
    }

    async function checkEnd() {
      if (state.playerHP <= 0) {
        stop("bgm_batalla");
        sm.goTo("end", { result: "death", maskIndex });
        return;
      }
      const vencioAtacando = state.maskHP <= 0 && (mask.winCondition === "atacar" || mask.winCondition === "ambas");
      const vencioEntendiendo = state.understood && (mask.winCondition === "accionCorrecta" || mask.winCondition === "ambas");
      if (vencioAtacando || vencioEntendiendo) {
        await say(mask.dialogos.derrota);
        stop("bgm_batalla");
        sm.goTo("end", {
          result: "victory",
          via: vencioEntendiendo ? "entendida" : "atacada",
          maskIndex,
        });
        return;
      }
      playerTurn();
    }

    // --- acciones del jugador ---
    async function doAtacar() {
      if (state.busy) return;
      state.busy = true;
      setMenu(false);
      menuEl.hidden = true;
      state.maskHP = Math.max(0, state.maskHP - DANO_ATAQUE);
      updateHP();
      await say(`Golpeas a ${mask.nombre}. (-${DANO_ATAQUE})`);
      state.mood = state.understood ? "calmada" : "neutral";
      await maskTurn();
    }

    async function doDialogar(kind) {
      if (state.busy) return;
      state.busy = true;
      submenuEl.hidden = true;
      const arr = mask.dialogos[kind] ?? ["..."];
      const linea = arr[Math.floor(Math.random() * arr.length)];
      await say(linea);
      await say(mask.dialogos.pistaAccion); // la pista ayuda a descubrir la acción
      state.mood = state.understood ? "calmada" : "neutral";
      await maskTurn();
    }

    async function doAccion(actionId) {
      if (state.busy) return;
      state.busy = true;
      submenuEl.hidden = true;
      if (actionId === mask.conceptoCorrecto) {
        state.understood = true;
        state.mood = "calmada";
        play("sfx_accion_ok");
        await say(mask.dialogos.calma);
      } else {
        state.mood = "enojada";
        await say(mask.dialogos.enojo);
      }
      await maskTurn();
    }

    // --- wiring del menú principal ---
    menuEl.addEventListener("click", (e) => {
      const act = e.target.closest("[data-act]")?.dataset.act;
      if (!act || state.busy) return;
      if (act === "atacar") {
        doAtacar();
      } else if (act === "dialogar") {
        openSubmenu([
          { label: "Preguntar", onClick: () => doDialogar("preguntar") },
          { label: "Gritar", onClick: () => doDialogar("gritar") },
          { label: "Llorar", onClick: () => doDialogar("llorar") },
        ]);
      } else if (act === "accion") {
        openSubmenu(actions.map((a) => ({ label: a.label, onClick: () => doAccion(a.id) })));
      }
    });

    // --- arranque de la batalla ---
    play("bgm_batalla", { loop: true, volume: 0.5 });
    menuEl.hidden = true;
    (async () => {
      await say(mask.dialogos.intro);
      playerTurn();
    })();
  },

  exit() {
    this.el?.remove();
    this.el = null;
  },
};
