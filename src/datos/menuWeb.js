import { Hammer, SlidersHorizontal, Layers, Camera, Store, Printer, Share2, CircleHelp, Gem, ShieldCheck, FileText, Cookie, Users, Factory, Briefcase } from 'lucide-react';

// Cada ítem: `seccion` hace scroll en la web; `href` navega a otra ruta.
export const MENU_GRUPOS = [
  { id: 'producto', etiqueta: 'Producto', items: [
    { icono: Hammer, titulo: 'Editor en el navegador', texto: 'Abre, ajusta y exporta sin subir nada.', href: '#/editor' },
    { icono: SlidersHorizontal, titulo: 'Demo en vivo', texto: 'Mueve los controles y mira el antes y después.', seccion: 'demo' },
    { icono: Layers, titulo: 'Recetas de forja', texto: 'Ajustes guardados que se aplican con un clic.', seccion: 'recetas' },
    { icono: Factory, titulo: 'Producción en serie', texto: 'Lote de forja y formatos para tus redes.', seccion: 'produccion' },
  ] },
  { id: 'soluciones', etiqueta: 'Para quién', items: [
    { icono: Camera, titulo: 'Fotógrafos', texto: 'Entregas con el mismo estilo, más rápido.', seccion: 'recetas' },
    { icono: Store, titulo: 'Tiendas en línea', texto: 'Fotos de catálogo listas para vender.', seccion: 'funciones' },
    { icono: Printer, titulo: 'Documentos y planos', texto: 'Escaneos legibles en blanco y negro.', seccion: 'recetas' },
    { icono: Share2, titulo: 'Redes sociales', texto: 'Colores vivos para destacar en el feed.', seccion: 'recetas' },
  ] },
  { id: 'recursos', etiqueta: 'Recursos', items: [
    { icono: Briefcase, titulo: 'Casos de uso', texto: 'Cómo trabaja cada oficio con PixelForge.', seccion: 'casos' },
    { icono: CircleHelp, titulo: 'Preguntas frecuentes', texto: 'Privacidad, formatos y cómo guardar.', seccion: 'preguntas' },
    { icono: ShieldCheck, titulo: 'Privacidad', texto: 'Tus fotos nunca salen de tu equipo.', href: '#/privacidad' },
    { icono: FileText, titulo: 'Términos de uso', texto: 'Las reglas claras del servicio.', href: '#/terminos' },
    { icono: Cookie, titulo: 'Cookies', texto: 'Solo almacenamiento local, sin rastreo.', href: '#/cookies' },
  ] },
];

export const MENU_ENLACES = [{ icono: Gem, etiqueta: 'Planes', seccion: 'planes' }, { icono: Users, etiqueta: 'Contacto', seccion: 'cierre' }];
