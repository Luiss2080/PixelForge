import { PREGUNTAS } from '../datos/preguntas';

export const SUGERENCIAS = ['¿Mis fotos se suben?', '¿Cuánto cuesta?', '¿Qué es una receta?', 'Hablar con una persona'];

const REGLAS = [
  [/sub(en|ir|o)|privac|servidor|segur/i, PREGUNTAS[0][1]],
  [/cuesta|precio|plan|pago|pagar|bs/i, 'Hay tres planes: Aprendiz (gratis), Taller (Bs 49 al mes) y Estudio (Bs 129 al mes). Son precios de ejemplo; por WhatsApp coordinamos el pago.'],
  [/receta/i, PREGUNTAS[2][1]],
  [/formato|jpg|png|webp|export/i, PREGUNTAS[3][1]],
  [/guard|perd|proyecto|navegador/i, PREGUNTAS[4][1]],
  [/gratis|instal/i, PREGUNTAS[1][1]],
  [/hola|buenas|buen d/i, '¡Hola! Soy Chispa. Puedo contarte cómo funciona el editor, los planes o las recetas.'],
];

export function responder(texto) {
  const r = REGLAS.find(([patron]) => patron.test(texto));
  return r ? r[1] : 'No estoy seguro de eso. Escríbenos por WhatsApp y una persona te responde en horario de oficina.';
}
