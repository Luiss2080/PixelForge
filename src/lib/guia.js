import { CATEGORIAS_PLANTILLA } from '../datos/plantillas';

/** Flujo guiado «Arma tu receta»: tres preguntas y una recomendación con las recetas guardadas. */
export const PASOS = [
  { id: 'tema', pregunta: '¿Qué vas a forjar?', opciones: CATEGORIAS_PLANTILLA },
  { id: 'destino', pregunta: '¿Dónde se van a ver?', opciones: ['Redes sociales', 'Catálogo de WhatsApp', 'Impresión o archivo'] },
  { id: 'cantidad', pregunta: '¿Cuántas fotos son?', opciones: ['Una foto', 'De 2 a 20', 'Más de 20'] },
];

export function recomendar(respuestas, recetas) {
  const activas = recetas.filter((r) => r.estado === 'activa').sort((a, b) => b.usos - a.usos);
  const receta = activas.find((r) => r.categoria === respuestas.tema) ?? activas[0] ?? null;
  let herramienta = { nombre: 'Editor', href: `#/editor${receta ? `?receta=${receta.id}` : ''}` };
  if (respuestas.cantidad !== 'Una foto') herramienta = { nombre: 'Lote de forja', href: '#/panel/lote' };
  else if (respuestas.destino !== 'Impresión o archivo') herramienta = { nombre: 'Kit de formatos', href: '#/panel/formatos' };
  return { receta, herramienta };
}

export const resumenGuia = (respuestas, { receta, herramienta }) =>
  `Hola PixelForge. Foto: ${respuestas.tema}. Destino: ${respuestas.destino}. Cantidad: ${respuestas.cantidad}. Receta sugerida: ${receta?.nombre ?? 'por definir'} (${herramienta.nombre}).`;
