# A.K.I.R.A — Roadmap, arquitectura y estado

> Documento **vivo** de desarrollo. El **contexto/diseño completo** está en
> [`GAME_DESIGN.md`](GAME_DESIGN.md). Este archivo es el **plan técnico + checklist**
> de lo que llevamos.

---

## Cómo correr el juego

Usa **ES Modules**, así que necesita servirse por http (no `file://`):

```bash
# desde la raíz del repo
python -m http.server 8000 --bind 127.0.0.1
# luego abrir http://localhost:8000/
```

(o la extensión "Live Server" de VS Code).

**Controles:**
- PC: `Espacio` / `↑` = saltar · `↓` = agacharse · click en los botones.
- Móvil: tap = saltar · deslizar abajo = agacharse.

**Debug:** `?to=battle&mask=0` salta directo a una pelea; `?to=room|end` fuerza escena.

---

## Arquitectura implementada

**Decisiones clave:**
- **HTML + CSS + JS vanilla con ES Modules.** Sin frameworks, sin build, sin npm (el juego). Destino: estático (GitHub Pages / Neocities).
- **Render híbrido:** cuarto, menús, diálogos y HP en **DOM+CSS**; **solo el runner en Canvas**.
- **Lienzo lógico 640×480 (4:3)** escalado por `transform: scale()` con letterbox; todo se programa en esas coordenadas.
- **Data-driven:** las máscaras viven en `js/data/masks.js`; añadir/editar contenido = solo datos.

**Mapa de archivos:**
```
index.html                  # lienzo #game + carga de fuentes/CSS/módulos
css/
  base.css                  # reset, lienzo 4:3, letterbox, pixelado, variables
  scenes.css                # estilos de cuarto, transición, batalla y fin
js/
  main.js                   # arranque: viewport + input + audio + SceneManager
  core/
    viewport.js             # escala/centra el lienzo (resize + rotación)
    sceneManager.js         # máquina de escenas (room→transition→battle→end→room)
    input.js                # input abstracto (JUMP/DUCK/CONFIRM/CANCEL) teclado+touch
    assets.js               # precarga/cache de imágenes + espera de fuentes
    audio.js                # wrapper de audio (placeholder hasta tener pistas)
  data/
    config.js               # constantes de tuneo (HP, daños, runner, mood)
    masks.js                # las 7 máscaras (amae completa, 6 con TODO)
    actions.js              # las 7 acciones del menú "Acción"
  battle/
    runner.js               # minijuego dino en Canvas (salto/agacharse, colisión)
    dialogue.js             # efecto máquina de escribir
  scenes/
    roomScene.js            # cuarto POV + cofre clickeable
    transitionScene.js      # transición fade/glitch
    battleScene.js          # UI de batalla + motor de turnos
    endScene.js             # muerte / victoria → vuelve al cofre
images/                     # assets del creador (fondos, personajes) + placeholders
```

---

## Checklist de progreso (12 commits / 1 vertical slice)

### ✅ Hecho — rebanada vertical jugable (verificada con 0 errores JS)
- [x] **Step 1** — Andamiaje + lienzo 4:3 con letterbox.
- [x] **Step 2** — Capa de input (teclado + touch) + precarga de assets + wrapper de audio.
- [x] **Step 3** — Cuarto POV + cofre clickeable + transición glitch.
- [x] **Step 4** — UI de batalla (sprite del jefe, HP, diálogo, 3 botones + submenús).
- [x] **Step 5** — Datos de máscaras y acciones (amae completa; 6 con placeholder + TODO).
- [x] **Step 6** — Motor de turnos + "ánimo" (calmada/neutral/enojada).
- [x] **Step 7** — Runner en Canvas (saltar/agacharse, colisión AABB, daño por golpe).
- [x] **Step 8** — Vertical slice **amae/dependencia** de punta a punta: 2 rutas de victoria
      ("atacada" / "entendida") + muerte → todo vuelve al cofre.

### ⏳ Pendiente
- [ ] **Step 9** — Expandir a las 6 máscaras restantes (solo datos: diálogos, patrones, winCondition).
- [ ] **Step 10** — Estética pesada: grano/CRT/viñeta/glitch (CSS + SVG `feTurbulence`), fuentes.
- [ ] **Step 11** — Integrar música/SFX del álbum (los *hooks* de audio ya existen).
- [ ] **Step 12** — Trigger del final Easter Egg (gancho extensible).
- [ ] Encadenar máscaras (hoy victoria vuelve al cofre; luego → siguiente máscara).

---

## Placeholders esperando assets del creador
- **Cofre** (hoy SVG simple) → arte real.
- **Jugador y obstáculos del runner** (hoy rectángulos en canvas) → sprites.
- **Sprite de AKIRA / muerte** (7º jefe) → falta del todo.
- **Diálogos** de las 6 máscaras restantes (hoy `TODO`).
- **Audio:** música de cuarto/batalla y SFX (golpe, acción correcta, salto, cofre).

---

## Decisiones abiertas (no bloqueantes)
- `winCondition` de las 6 máscaras restantes (amae = `"ambas"` fijo).
- Quiénes son **marceline** y **adri** (¿personas reales? — afecta el tono de sus diálogos).
- Números finos de combate y patrones de runner por máscara (todo en `config.js`/`masks.js`).
- Reconciliar `mascaras.png` (borrador viejo) — ya se decidió que manda §5 de `GAME_DESIGN.md`.
