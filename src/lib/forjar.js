import { dibujar, blobDesdeCanvas } from '../editor/render';

const cargarImagen = (src) => new Promise((resolver, rechazar) => {
  const img = new Image();
  img.onload = () => resolver(img);
  img.onerror = () => rechazar(new Error('No se pudo abrir la imagen.'));
  img.src = src;
});

/** Abre una foto y la devuelve en un lienzo con la receta ya aplicada. */
export async function forjar(src, receta) {
  const img = await cargarImagen(src);
  const lienzo = document.createElement('canvas');
  const ajustes = receta
    ? { brillo: receta.brillo, contraste: receta.contraste, saturacion: receta.saturacion, tono: receta.tono, desenfoque: receta.desenfoque }
    : {};
  dibujar(lienzo, img, { rotacion: 0, ajustes, filtro: receta?.filtro ?? 'ninguno' });
  return lienzo;
}

export async function descargarLienzo(lienzo, formato, nombre, calidad = 0.9) {
  const blob = await blobDesdeCanvas(lienzo, formato, calidad);
  if (!blob) throw new Error('El navegador no pudo generar el archivo.');
  const url = URL.createObjectURL(blob);
  const enlace = document.createElement('a');
  enlace.href = url;
  enlace.download = nombre;
  enlace.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
