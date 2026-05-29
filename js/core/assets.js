// assets.js — precarga y cache de imágenes; espera de fuentes.

const imgCache = new Map(); // src -> HTMLImageElement (ya cargada)

/** Carga (o devuelve de cache) una imagen. Resuelve con el HTMLImageElement. */
export function loadImage(src) {
  if (imgCache.has(src)) return Promise.resolve(imgCache.get(src));
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      imgCache.set(src, img);
      resolve(img);
    };
    img.onerror = () => reject(new Error("No se pudo cargar imagen: " + src));
    img.src = src;
  });
}

/** Imagen ya cargada (o null si aún no). Para dibujar en canvas sin await. */
export function getImage(src) {
  return imgCache.get(src) || null;
}

/** Precarga una lista de imágenes. Tolera fallos individuales (los loguea). */
export async function preloadImages(list) {
  const results = await Promise.allSettled(list.map(loadImage));
  results.forEach((r, i) => {
    if (r.status === "rejected") console.warn("[assets]", list[i], r.reason?.message);
  });
}

/** Espera a que las fuentes web estén listas (no bloquea si no soporta). */
export async function waitFonts() {
  try {
    if (document.fonts?.ready) await document.fonts.ready;
  } catch {
    /* noop */
  }
}
