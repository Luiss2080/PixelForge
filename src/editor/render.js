import { cssFilter, aplicarFiltro } from '../filters';

export const LADO_MAXIMO = 2400;

/** Tamaño de trabajo: reduce imágenes enormes para que los filtros por píxel sean ágiles. */
export function tamanoTrabajo(ancho, alto, rotacion = 0) {
  const k = Math.min(1, LADO_MAXIMO / Math.max(ancho, alto));
  const w = Math.round(ancho * k);
  const h = Math.round(alto * k);
  return rotacion % 180 === 0 ? { w, h } : { w: h, h: w };
}

/** Dibuja la imagen con rotación, ajustes CSS y filtro de un clic. */
export function dibujar(canvas, img, estado, original = false) {
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const rot = ((estado.rotacion % 360) + 360) % 360;
  const { w, h } = tamanoTrabajo(img.naturalWidth || img.width, img.naturalHeight || img.height, rot);
  if (canvas.width !== w) canvas.width = w;
  if (canvas.height !== h) canvas.height = h;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.rotate((rot * Math.PI) / 180);
  const dw = rot % 180 === 0 ? w : h;
  const dh = rot % 180 === 0 ? h : w;
  ctx.filter = original ? 'none' : cssFilter(estado.ajustes);
  ctx.drawImage(img, -dw / 2, -dh / 2, dw, dh);
  ctx.restore();
  if (!original && estado.filtro !== 'ninguno') {
    const datos = ctx.getImageData(0, 0, w, h);
    aplicarFiltro(datos, estado.filtro);
    ctx.putImageData(datos, 0, 0);
  }
  return { w, h };
}

export const FORMATOS_EXPORTACION = [
  { id: 'jpg', etiqueta: 'JPG', mime: 'image/jpeg', ext: 'jpg' },
  { id: 'png', etiqueta: 'PNG', mime: 'image/png', ext: 'png' },
  { id: 'webp', etiqueta: 'WebP', mime: 'image/webp', ext: 'webp' },
];

export const TIPOS_ACEPTADOS = ['image/jpeg', 'image/png', 'image/webp'];
export const PESO_MAXIMO = 25 * 1024 * 1024;

/** Valida un archivo antes de abrirlo. Devuelve un mensaje de error o null. */
export function validarArchivo(archivo) {
  if (!archivo) return 'No se recibió ningún archivo.';
  if (!TIPOS_ACEPTADOS.includes(archivo.type)) return 'Formato no admitido. Usa JPG, PNG o WebP.';
  if (archivo.size > PESO_MAXIMO) return 'La imagen pesa más de 25 MB. Prueba con una más liviana.';
  return null;
}

export function blobDesdeCanvas(canvas, formato, calidad) {
  return new Promise((resolver) => canvas.toBlob(resolver, formato.mime, calidad));
}
