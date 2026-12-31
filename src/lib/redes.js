// Perfiles de ejemplo: no son cuentas reales de la marca.
export const REDES = [
  { id: 'tiktok', nombre: 'TikTok', usuario: '@pixelforge.ejemplo', url: 'https://www.tiktok.com/@pixelforge.ejemplo', color: '#25f4ee' },
  { id: 'whatsapp', nombre: 'WhatsApp', usuario: '+591 70000000', url: 'https://wa.me/59170000000', color: '#25d366' },
  { id: 'instagram', nombre: 'Instagram', usuario: '@pixelforge.ejemplo', url: 'https://www.instagram.com/pixelforge.ejemplo', color: '#ff4f9a' },
  { id: 'facebook', nombre: 'Facebook', usuario: 'PixelForge (de ejemplo)', url: 'https://www.facebook.com/pixelforge.ejemplo', color: '#4c8bf5' },
  { id: 'x', nombre: 'X', usuario: '@pixelforge_ej', url: 'https://x.com/pixelforge_ej', color: '#f5f5f5' },
];

export const WHATSAPP_NUMERO = '59170000000';
export const whatsappUrl = (mensaje = 'Hola PixelForge, quiero saber más.') =>
  `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
