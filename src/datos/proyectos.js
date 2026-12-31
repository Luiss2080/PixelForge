// Clientes y datos ficticios de Santa Cruz de la Sierra: todo es «de ejemplo».
const P = (n, nombre, cliente, ci, telefono, formato, ancho, alto, peso, estado, plantillaId, nota, actualizado) => ({
  id: `pr-${String(n).padStart(2, '0')}`, nombre, cliente, ci, telefono, formato, ancho, alto, peso, estado, plantillaId, nota, actualizado,
});

export const PROYECTOS = [
  P(1, 'Catálogo de empanadas salteñas', 'Dulces La Pascana', '6789012 SC', '+591 70000001', 'JPG', 2400, 1600, 840, 'terminado', 'pl-02', 'Ocho fotos de producto sobre fondo claro.', '2026-12-29T16:20:00-04:00'),
  P(2, 'Retrato institucional de Marcela Rojas', 'Clínica Sonrisa Equipetrol', '7123456 SC', '+591 70000002', 'PNG', 3000, 2000, 2310, 'terminado', 'pl-01', 'Cuatro retratos del equipo médico.', '2026-12-28T10:05:00-04:00'),
  P(3, 'Portada de Facebook, feria de verano', 'Feria Cambódromo Verano', '5432109 SC', '+591 70000003', 'JPG', 1640, 624, 310, 'borrador', 'pl-05', 'Falta el logo de los auspiciadores.', '2026-12-30T09:40:00-04:00'),
  P(4, 'Escaneo de planos de la casa de Urbarí', 'Arq. Rodrigo Suárez', '4567890 SC', '+591 70000004', 'PNG', 4200, 2970, 3050, 'terminado', 'pl-03', 'Planos antiguos a blanco y negro legible.', '2026-12-26T14:30:00-04:00'),
  P(5, 'Álbum de aniversario, 50 años', 'Familia Chávez Vaca', '3456789 SC', '+591 70000005', 'JPG', 2000, 1500, 1120, 'borrador', 'pl-04', 'Doce fotos antiguas en sepia.', '2026-12-30T17:15:00-04:00'),
  P(6, 'Paisaje del Parque Lomas de Arena', 'Turismo Oriente Aventura', '8901234 SC', '+591 70000006', 'WebP', 3840, 2160, 1480, 'terminado', 'pl-06', 'Banner para el sitio web del operador.', '2026-12-24T11:50:00-04:00'),
  P(7, 'Línea de joyería de plata', 'Joyas Takesi', '2345678 SC', '+591 70000007', 'PNG', 2800, 2800, 1960, 'terminado', 'pl-02', 'Fondos neutros para tienda en línea.', '2026-12-22T13:00:00-04:00'),
  P(8, 'Historias de Instagram, promo navideña', 'Boutique Mamá Kaia', '9012345 SC', '+591 70000008', 'JPG', 1080, 1920, 420, 'terminado', 'pl-05', 'Cuatro piezas verticales.', '2026-12-20T19:25:00-04:00'),
  P(9, 'Fotos de platos del menú de verano', 'Restaurante El Fogón Cruceño', '1234567 SC', '+591 70000009', 'JPG', 3000, 2000, 1760, 'borrador', 'pl-01', 'Pendiente elegir tomas finales.', '2026-12-29T20:10:00-04:00'),
  P(10, 'Credenciales del equipo de fútbol juvenil', 'Escuela Deportiva Piraí', '6543210 SC', '+591 70000010', 'PNG', 800, 1000, 190, 'archivado', 'pl-03', 'Entregadas en noviembre.', '2026-11-18T10:00:00-04:00'),
  P(11, 'Fachada del taller mecánico', 'Taller Hermanos Justiniano', '7654321 SC', '+591 70000011', 'JPG', 2600, 1733, 970, 'archivado', 'pl-08', 'Revisión de bordes de las piezas.', '2026-11-05T15:35:00-04:00'),
  P(12, 'Afiche de la verbena de Año Nuevo', 'Club Social Plan Tres Mil', '8765432 SC', '+591 70000012', 'PNG', 2480, 3508, 2740, 'borrador', 'pl-07', 'Texto sobre fondo desenfocado.', '2026-12-30T21:00:00-04:00'),
];

export const ESTADOS_PROYECTO = [
  { id: 'borrador', etiqueta: 'Borrador', clase: 'bg-ambar/20 text-amber-800' },
  { id: 'terminado', etiqueta: 'Terminado', clase: 'bg-emerald-100 text-emerald-800' },
  { id: 'archivado', etiqueta: 'Archivado', clase: 'bg-stone-200 text-stone-700' },
];
export const FORMATOS = ['JPG', 'PNG', 'WebP'];
export const etiquetaEstado = (id) => ESTADOS_PROYECTO.find((e) => e.id === id)?.etiqueta ?? 'Sin estado';
