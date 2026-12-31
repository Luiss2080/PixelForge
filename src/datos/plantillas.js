// Recetas de forja de ejemplo: cada una es un conjunto de ajustes reutilizable.
const R = (id, nombre, categoria, ajustes, filtro, usos, estado, creada, descripcion) => ({
  id, nombre, categoria, ...ajustes, filtro, usos, estado, creada, descripcion,
});

export const PLANTILLAS = [
  R('pl-01', 'Brasa cálida', 'Retrato', { brillo: 108, contraste: 112, saturacion: 118, tono: -8, desenfoque: 0 }, 'ninguno', 42, 'activa', '2026-09-04T10:15:00-04:00', 'Piel con luz de atardecer, sin perder detalle.'),
  R('pl-02', 'Acero frío', 'Producto', { brillo: 100, contraste: 125, saturacion: 90, tono: 12, desenfoque: 0 }, 'ninguno', 31, 'activa', '2026-09-18T16:40:00-04:00', 'Fondos limpios y metales con carácter para catálogos.'),
  R('pl-03', 'Tinta de periódico', 'Documento', { brillo: 105, contraste: 150, saturacion: 0, tono: 0, desenfoque: 0 }, 'gris', 27, 'activa', '2026-10-02T09:05:00-04:00', 'Escaneos legibles en blanco y negro.'),
  R('pl-04', 'Sepia de barrio', 'Retrato', { brillo: 102, contraste: 105, saturacion: 100, tono: 0, desenfoque: 0 }, 'sepia', 19, 'activa', '2026-10-15T11:30:00-04:00', 'Aire de foto antigua para homenajes y aniversarios.'),
  R('pl-05', 'Chispa para redes', 'Redes', { brillo: 110, contraste: 118, saturacion: 135, tono: 0, desenfoque: 0 }, 'ninguno', 64, 'activa', '2026-10-28T18:10:00-04:00', 'Colores vivos que se destacan en el feed.'),
  R('pl-06', 'Llanura del Oriente', 'Paisaje', { brillo: 104, contraste: 110, saturacion: 125, tono: 6, desenfoque: 0 }, 'ninguno', 22, 'activa', '2026-11-09T08:45:00-04:00', 'Verdes profundos y cielos limpios.'),
  R('pl-07', 'Sello de agua suave', 'Redes', { brillo: 100, contraste: 100, saturacion: 100, tono: 0, desenfoque: 2 }, 'ninguno', 8, 'borrador', '2026-12-03T15:20:00-04:00', 'Fondo desenfocado para poner texto encima.'),
  R('pl-08', 'Negativo de taller', 'Producto', { brillo: 100, contraste: 100, saturacion: 100, tono: 0, desenfoque: 0 }, 'negativo', 5, 'borrador', '2026-12-12T12:00:00-04:00', 'Revisión de bordes y rebabas en piezas metálicas.'),
];

export const CATEGORIAS_PLANTILLA = ['Retrato', 'Producto', 'Paisaje', 'Redes', 'Documento'];
export const FILTROS = [
  { id: 'ninguno', etiqueta: 'Sin filtro' },
  { id: 'gris', etiqueta: 'Escala de grises' },
  { id: 'sepia', etiqueta: 'Sepia' },
  { id: 'negativo', etiqueta: 'Negativo' },
  { id: 'binario', etiqueta: 'Blanco y negro puro' },
];
export const etiquetaFiltro = (id) => FILTROS.find((f) => f.id === id)?.etiqueta ?? 'Sin filtro';
