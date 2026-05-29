# A.K.I.R.A — Documento de diseño (ARG del álbum)

> Documento **vivo** = **contexto/diseño completo** del proyecto. Recoge las decisiones
> tomadas. Lo marcado con ⚠️ **POR DEFINIR** sigue en discusión.
> El **plan técnico + checklist de progreso** está en [`ROADMAP.md`](ROADMAP.md).

---

## 1. Concepto / Pitch

Un "videojuego" dentro de una página web, parte de un **ARG (Alternate Reality Game)**
para un álbum musical. Es una experiencia tipo **Undertale** con estética de **terror
melancólico / psicológico** (no de sustos): blanco y negro, granulado, glitch, pixelado.

La pelea representa una **lucha interna**. **Akira** es una persona que reprime sus
sentimientos. El "jefe" no es un monstruo externo: son las **7 máscaras** de la propia
Akira. Se pelea contra ellas una por una hasta llegar a la cara real: **AKIRA**.

**La mecánica cuenta el tema del álbum:**
- *Atacar* las emociones = reprimirlas.
- *Entenderlas* (acción/diálogo correcto) = liberarlas.

---

## 2. Estética

- Blanco y negro, alto contraste, granulado/ruido, glitch, papel cuadriculado, pixelado.
- La criatura base es una cabeza tipo pasamontañas tejido con orejas puntudas
  (`images/estetica/akira1.png`). Cada máscara es esa cabeza con un diseño distinto
  (`images/referencias/mascaras.png`).
- Temas escritos en las referencias: inseguridad, debilidad, "paciencia / entender",
  culpa, soledad.
- POV: el jugador ve en primera persona.

---

## 3. Decisiones técnicas

| Tema | Decisión |
|---|---|
| Stack | **HTML + CSS + JS puro, con Canvas.** Una carpeta, fácil de subir, fácil de meter animaciones con PNGs. |
| Plataforma | **PC (teclado) y celular (touch).** |
| Lienzo | **4:3 horizontal (apaisado)**, con barras negras (letterbox) si sobra espacio. Coincide con `background.png` y favorece al runner. |
| Controles esquivar | Saltar / agacharse. PC: flechas/espacio. Móvil: tap = saltar, deslizar abajo = agacharse. |
| Idioma | **Español** (por defecto; todo el contenido está en español). |
| Animaciones | Por ahora PNGs estáticos; luego animaciones con varias imágenes. |
| Peso/render | Lo más ligero posible. Grano/ruido/CRT/viñeta vía **CSS + SVG `feTurbulence`** (sin imágenes). Pixelado vía `image-rendering: pixelated`. |

---

## 4. Estructura general

1. **Pantalla de inicio** — habitación gris, oscura, turbia, en POV. Solo hay un **cofre**
   en una esquina. La persona le da click al cofre y empieza el juego.
   - Al hacer click en el cofre: una **transición placeholder** (fade/glitch) → entra a la pelea.
2. **Boss-rush** — se pelea contra las 7 máscaras en orden. Cada máscara derrotada revela
   la siguiente.
   - **Por ahora (prototipo):** al **morir** vuelves al cofre; al **vencer** a la máscara
     **también** vuelves al cofre. (Luego encadenará a la siguiente máscara.)
3. **Jefe final: AKIRA** (la cara real).
4. **2 finales:**
   - **NORMAL** — venciste a las máscaras a golpes (las reprimiste de nuevo).
   - **EASTER EGG** — encontraste la acción/diálogo correcto de cada una (las entendiste).
     ⚠️ Trigger exacto y "premio" del ARG **POR DEFINIR** (lo vemos después de la mecánica).

---

## 5. Las 7 máscaras (orden y concepto) ✅ MAPEO CONFIRMADO

Cada máscara **encarna** una emoción/concepto. El orden de pelea y el concepto:

| Orden | Nombre | Concepto que encarna | ¿Se vence con…? | Notas |
|---|---|---|---|---|
| 1 | amae | **dependencia** | ⚠️ | amae (jp) = dependencia / querer ser consentido |
| 2 | arashi | **resignación** (rendirse) | ⚠️ | arashi (jp) = tormenta |
| 3 | marceline | **problema** | ⚠️ | ⚠️ ¿persona real / alter ego? |
| 4 | sabishii | **soledad** | ⚠️ | sabishii (jp) = soledad |
| 5 | adri | **diálogo** | ⚠️ | ⚠️ ¿persona real / alter ego? |
| 6 | gomen | **culpa** | ⚠️ | gomen (jp) = perdón → culpa |
| 7 | **AKIRA** | **muerte** | ⚠️ | jefe final (la cara real) |

> "¿Se vence con…?" = dialogando/acción correcta, solo atacando, o ambas (depende de cada máscara).

**✅ Acción que calma cada máscara = la de su MISMO concepto** (1:1):
amae↔`dependencia`, arashi↔`rendirse`, marceline↔`problema`, sabishii↔`soledad`,
adri↔`diálogo`, gomen↔`culpa`, AKIRA↔`muerte`. El jugador NO ve el concepto (la máscara se
llama "amae", no "dependencia"): debe **descubrir la acción correcta dialogando**.

**✅ Lista canónica = esta §5.** `mascaras.png` (Depresión, Psicosis, Miedo, Abandono, Muerte,
Soledad) es un **borrador viejo** y NO manda.

**⚠️ Por confirmar:**
- **marceline** y **adri** tienen nombres "de persona" (las demás son conceptos jp). ¿Son
  personas reales en la historia de Akira? (afecta el tono de sus diálogos)

---

## 6. Las 7 acciones (botón `Acción`)

Antes se llamaba "Defender". Renombrado a **`Acción`**. Las 7 (siempre visibles):

`dependencia` · `rendirse` · `problema` · `soledad` · `diálogo` · `culpa` · `muerte`

Cada acción es la "llave" de una máscara concreta. El jugador descubre cuál sirve
**dialogando**.

---

## 7. Núcleo de la pelea (por turnos)

Por cada máscara:

1. **Aparece la máscara** con su patrón de ataque.
2. **TU TURNO — 3 botones:**
   - **`Atacar`** — daño directo (vía bruta → ruta Normal).
   - **`Dialogar`** — opciones (preguntar / gritar / llorar). Da pistas/historia que
     insinúan qué acción necesita esa máscara.
   - **`Acción`** — eliges 1 de las 7. Cada máscara reacciona distinto:
     - **Acción correcta** → la "calma": menos daño cuando no esquivas y/o patrón más
       lento/fácil.
     - **Acción equivocada** → la máscara **se enoja**: patrón más rápido o más daño ese turno.
3. **TURNO DE LA MÁSCARA** — segmento *runner* (ver §8) con su patrón. Si te golpean,
   pierdes HP. Más fácil si ya acertaste la acción.
4. Repetir hasta resolver/derrotar la máscara → siguiente → … → AKIRA.

**Variedad clave:** cómo se cierra cada pelea **depende de la máscara** — unas se vencen
dialogando/con la acción correcta, otras solo atacando. El diálogo correcto siempre ayuda.

---

## 8. Modo runner (esquivar) — estilo dino de Google

- NO es el corazón en la caja de Undertale. Es un **runner**: el personaje corre solo y el
  jugador **salta** y **se agacha** para esquivar lo que la máscara lanza.
- **Cada máscara lanza cosas diferentes, con patrones diferentes.**
- Controles: PC (espacio/flecha arriba = saltar, flecha abajo = agacharse);
  móvil (tap = saltar, deslizar abajo = agacharse).
- ⚠️ Detalles **POR DEFINIR**: duración del segmento, obstáculos concretos por máscara,
  velocidad, si hay suelo fijo, etc.

---

## 9. HP / dificultad

- Se puede ganar y perder (hay muerte/Game Over).
- **El HP del jugador NO se recupera** (ni con curación ni entre máscaras). Cada golpe cuenta.
- **Al morir → vuelves al cofre** (reinicio desde el inicio).
- **Al vencer a la máscara → también vuelves al cofre** (placeholder del prototipo; luego
  encadenará a la siguiente máscara).
- ⚠️ Por afinar: cuánto daño hace cada golpe, HP de las máscaras que se vencen atacando,
  dificultad fina del esquivar.

---

## 10. Assets y recursos

**Ya entregados (del creador):**
- `images/fondos/background.png` — habitación/pasillo oscuro (cuarto de inicio / fondo POV).
- `images/personajes/` — 6 sprites de cuerpo completo, pixel art B/N, nombrados por concepto
  y en poses emocionales: `dependencia`, `rendirse`, `problema`, `soledad`, `dialogo`, `culpa`.
- `images/estetica/`, `images/referencias/` — referencias de estética y máscaras.

**Placeholders temporales (solo para "verlo bonito por encima"; el creador reemplaza luego):**
- **Falta sprite de AKIRA / muerte** (7º jefe) → placeholder.
- Falta: sprite del cofre, personaje que corre en el runner, obstáculos por máscara, iconos UI.
- **Fuentes (Google Fonts, OFL, libres):** pixel → *VT323 / Silkscreen / Rubik Pixels*;
  título terror → *Creepster*; texto tipo máquina de escribir → *Special Elite*. Se enlazan,
  no se descargan.
- **Grano/ruido/CRT/viñeta:** generado con **CSS + SVG `feTurbulence`** (cero imágenes, muy
  ligero, animable).

> ⚠️ Todo placeholder es temporal: el creador irá mandando cada cosa mejorada.

---

## 11. Pendientes / próximas conversaciones

- [x] **Mapeo de §5**: orden y concepto de cada máscara confirmados.
- [x] **Acción que calma = mismo concepto** (1:1).
- [x] **Inicio:** cofre → transición placeholder → pelea.
- [x] **HP:** no se recupera; morir → cofre; vencer → cofre (placeholder).
- [x] Audio: el creador **ya tiene música/SFX del álbum** para integrar.
- [x] Idioma: **español**.
- [ ] Reconciliar conceptos de §5 con los rótulos de `mascaras.png`.
- [ ] Quiénes son **marceline** y **adri** (¿personas reales?).
- [ ] Detalle del runner por máscara (obstáculos, patrones, duración, velocidad).
- [ ] Daño por golpe / HP de máscaras / dificultad fina.
- [ ] Diálogos de cada máscara (guion).
- [ ] Finales: trigger del Easter Egg y "premio" del ARG.
