const H = (n, tipo, proyecto, detalle, usuario, fecha) => ({ id: `hi-${String(n).padStart(2, '0')}`, tipo, proyecto, detalle, usuario, fecha });

export const HISTORIAL = [
  H(1, 'exportacion', 'Fotos de platos del menú de verano', 'Exportó 3 imágenes en JPG, calidad 90 %.', 'Mariana Roca', '2026-12-30T22:05:00-04:00'),
  H(2, 'edicion', 'Afiche de la verbena de Año Nuevo', 'Aplicó la receta «Sello de agua suave».', 'Mariana Roca', '2026-12-30T21:00:00-04:00'),
  H(3, 'edicion', 'Álbum de aniversario, 50 años', 'Ajustó el tono a −4 y aplicó sepia.', 'Mariana Roca', '2026-12-30T17:15:00-04:00'),
  H(4, 'edicion', 'Portada de Facebook, feria de verano', 'Subió la saturación al 135 %.', 'Diego Parada', '2026-12-30T09:40:00-04:00'),
  H(5, 'sesion', 'Cuenta', 'Inició sesión desde Santa Cruz de la Sierra.', 'Diego Parada', '2026-12-30T09:12:00-04:00'),
  H(6, 'exportacion', 'Catálogo de empanadas salteñas', 'Exportó 8 imágenes en JPG, calidad 85 %.', 'Mariana Roca', '2026-12-29T16:30:00-04:00'),
  H(7, 'plantilla', 'Chispa para redes', 'Creó la receta con saturación 135 %.', 'Diego Parada', '2026-12-29T12:10:00-04:00'),
  H(8, 'edicion', 'Retrato institucional de Marcela Rojas', 'Aplicó la receta «Brasa cálida».', 'Mariana Roca', '2026-12-28T10:05:00-04:00'),
  H(9, 'exportacion', 'Retrato institucional de Marcela Rojas', 'Exportó 4 imágenes en PNG.', 'Mariana Roca', '2026-12-28T10:40:00-04:00'),
  H(10, 'edicion', 'Escaneo de planos de la casa de Urbarí', 'Contraste al 150 % y escala de grises.', 'Diego Parada', '2026-12-26T14:30:00-04:00'),
  H(11, 'exportacion', 'Escaneo de planos de la casa de Urbarí', 'Exportó 6 imágenes en PNG.', 'Diego Parada', '2026-12-26T15:00:00-04:00'),
  H(12, 'exportacion', 'Paisaje del Parque Lomas de Arena', 'Exportó 1 imagen en WebP, calidad 92 %.', 'Mariana Roca', '2026-12-24T12:00:00-04:00'),
  H(13, 'plantilla', 'Llanura del Oriente', 'Actualizó el tono a +6.', 'Mariana Roca', '2026-12-23T08:20:00-04:00'),
  H(14, 'edicion', 'Línea de joyería de plata', 'Aplicó la receta «Acero frío».', 'Diego Parada', '2026-12-22T13:00:00-04:00'),
  H(15, 'exportacion', 'Historias de Instagram, promo navideña', 'Exportó 4 imágenes en JPG.', 'Mariana Roca', '2026-12-20T19:40:00-04:00'),
  H(16, 'sesion', 'Cuenta', 'Inició sesión desde Santa Cruz de la Sierra.', 'Mariana Roca', '2026-12-20T18:50:00-04:00'),
];

export const TIPOS_HISTORIAL = [
  { id: 'edicion', etiqueta: 'Edición' },
  { id: 'exportacion', etiqueta: 'Exportación' },
  { id: 'plantilla', etiqueta: 'Receta' },
  { id: 'sesion', etiqueta: 'Sesión' },
];
export const etiquetaTipo = (id) => TIPOS_HISTORIAL.find((t) => t.id === id)?.etiqueta ?? 'Actividad';
