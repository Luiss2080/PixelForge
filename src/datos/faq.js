import { ShieldCheck, Gift, Layers, FileImage, Save, Gem, Wallet, Flame, Smartphone, Headset } from 'lucide-react';

export const FAQ = [
  { id: 'privacidad', icono: ShieldCheck, pregunta: '¿Mis fotos se suben a algún servidor?', claves: /sub(en|ir|o)|privac|servidor|segur|nube/i, respuesta: 'No. Todo se procesa en tu navegador con la API de Canvas. Tus imágenes nunca salen de tu equipo y no las guardamos en ningún lado.' },
  { id: 'gratis', icono: Gift, pregunta: '¿Es gratis? ¿Qué incluye?', claves: /gratis|gratuit|free|instal/i, respuesta: 'Sí. El plan Aprendiz es gratuito: editor completo, 3 recetas guardadas y exportación en JPG y PNG. No pide tarjeta ni instalación.' },
  { id: 'receta', icono: Layers, pregunta: '¿Qué es una receta de forja?', claves: /receta/i, respuesta: 'Es un conjunto de ajustes (brillo, contraste, saturación, tono, desenfoque y filtro) guardado con un nombre. Lo aplicas a otra foto con un solo clic.' },
  { id: 'formatos', icono: FileImage, pregunta: '¿Qué formatos puedo abrir y exportar?', claves: /formato|jpg|jpeg|png|webp|export|peso|mb/i, respuesta: 'Abres JPG, PNG y WebP de hasta 25 MB. Exportas en JPG, PNG o WebP, con la calidad que elijas y el peso estimado a la vista.' },
  { id: 'guardado', icono: Save, pregunta: '¿Dónde se guardan mis proyectos?', claves: /guard|perd|proyecto|navegador|historial/i, respuesta: 'En el almacenamiento local de este navegador, dentro de Mi espacio. Si borras los datos del sitio, se pierden; por eso conviene exportar lo importante.' },
  { id: 'planes', icono: Gem, pregunta: '¿Cuánto cuestan los planes?', claves: /cuesta|precio|plan|bs|costo|tarifa/i, respuesta: 'Aprendiz es gratis, Taller cuesta Bs 49 al mes y Estudio Bs 129 al mes. Son precios de ejemplo; sin contratos.' },
  { id: 'pago', icono: Wallet, pregunta: '¿Cómo pago un plan?', claves: /pago|pagar|transfer|qr|factura/i, respuesta: 'Por ahora lo coordinamos por WhatsApp: transferencia o pago QR. Te activamos el plan el mismo día en horario de atención.' },
  { id: 'temperatura', icono: Flame, pregunta: '¿Qué es la temperatura de forja?', claves: /temperatura|forja|grados/i, respuesta: 'Un indicador de 0 a 100° que resume cuánto trabajaste la imagen: fría, tibia, caliente o al rojo vivo.' },
  { id: 'celular', icono: Smartphone, pregunta: '¿Funciona en el celular?', claves: /celular|m[oó]vil|tel[eé]fono|tablet|android|iphone/i, respuesta: 'Sí, el editor y Mi espacio se adaptan a pantallas pequeñas. En fotos muy grandes un computador es más ágil.' },
  { id: 'persona', icono: Headset, pregunta: '¿Cómo hablo con una persona?', claves: /persona|humano|asesor|ayuda|soporte|whatsapp|contacto/i, respuesta: 'Escríbenos por WhatsApp al +591 70000000 (número de ejemplo). Respondemos de lunes a sábado, de 8:00 a 19:00, hora de Bolivia.' },
];

export const SALUDO = '¡Hola! Soy Chispa. Elige una pregunta de la lista o escríbeme la tuya.';
export const SIN_RESPUESTA = 'No estoy seguro de eso. Escríbenos por WhatsApp y una persona te responde en horario de atención.';

/** Busca la pregunta frecuente que mejor responde al texto libre. */
export function buscarFaq(texto) {
  return FAQ.find((f) => f.claves.test(texto)) ?? null;
}
