import { Camera, Store, GraduationCap, UtensilsCrossed } from 'lucide-react';

// Casos de uso por rol: situaciones de trabajo, no opiniones de personas.
export const CASOS = [
  { rol: 'Fotografía de eventos', icono: Camera, problema: 'Entregar 200 fotos de una boda con el mismo color.', solucion: 'Guarda una receta y pásala por el lote de forja: todas salen de la misma familia.', receta: 'Brasa cálida', color: 'from-ambar to-brasa' },
  { rol: 'Tienda en línea', icono: Store, problema: 'Cada producto necesita medidas distintas para cada red.', solucion: 'El kit de formatos recorta una sola foto en publicación, historia, portada y catálogo.', receta: 'Acero frío', color: 'from-acero to-acero-osc' },
  { rol: 'Docencia y archivo', icono: GraduationCap, problema: 'Apuntes y planos fotografiados que no se leen.', solucion: 'La receta de tinta sube el contraste y deja el texto limpio, sin subir nada a internet.', receta: 'Tinta de periódico', color: 'from-brasa to-ascua' },
  { rol: 'Restaurante', icono: UtensilsCrossed, problema: 'Fotos del menú apagadas por la luz del local.', solucion: 'Aviva el color, añade tu sello de marca y publica la carta el mismo día.', receta: 'Chispa para redes', color: 'from-ambar to-ascua' },
];
