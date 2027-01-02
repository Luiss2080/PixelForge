import { Hammer, SlidersHorizontal, Layers, Camera, Store, Printer, Share2, CircleHelp, Gem, ShieldCheck, FileText, Cookie, Users, Factory, Briefcase } from 'lucide-react';

// Cada ítem: `seccion` hace scroll en la web; `href` navega a otra ruta.
export const MENU_GRUPOS = [
  { id: 'producto', etiqueta: 'Producto', items: [
    { icono: Hammer, titulo: 'Editor en el navegador', vista: 'proyectos', texto: 'Abre, ajusta y exporta sin subir nada.', href: '#/editor' },
    { icono: SlidersHorizontal, titulo: 'Demo en vivo', vista: 'ajustes', texto: 'Mueve los controles y mira el antes y después.', seccion: 'demo' },
    { icono: Layers, titulo: 'Recetas de forja', vista: 'recetas', texto: 'Ajustes guardados que se aplican con un clic.', seccion: 'recetas' },
    { icono: Factory, titulo: 'Producción en serie', vista: 'lote', texto: 'Lote de forja y formatos para tus redes.', seccion: 'produccion' },
  ] },
  { id: 'soluciones', etiqueta: 'Para quién', items: [
    { icono: Camera, titulo: 'Fotógrafos', vista: 'proyectos', texto: 'Entregas con el mismo estilo, más rápido.', seccion: 'recetas' },
    { icono: Store, titulo: 'Tiendas en línea', vista: 'formatos', texto: 'Fotos de catálogo listas para vender.', seccion: 'funciones' },
    { icono: Printer, titulo: 'Documentos y planos', vista: 'recetas', texto: 'Escaneos legibles en blanco y negro.', seccion: 'recetas' },
    { icono: Share2, titulo: 'Redes sociales', vista: 'formatos', texto: 'Colores vivos para destacar en el feed.', seccion: 'recetas' },
  ] },
  { id: 'recursos', etiqueta: 'Recursos', items: [
    { icono: Briefcase, titulo: 'Casos de uso', vista: 'lote', texto: 'Cómo trabaja cada oficio con PixelForge.', seccion: 'casos' },
    { icono: CircleHelp, titulo: 'Preguntas frecuentes', vista: 'historial', texto: 'Privacidad, formatos y cómo guardar.', seccion: 'preguntas' },
    { icono: ShieldCheck, titulo: 'Privacidad', vista: 'ajustes', texto: 'Tus fotos nunca salen de tu equipo.', href: '#/privacidad' },
    { icono: FileText, titulo: 'Términos de uso', vista: 'historial', texto: 'Las reglas claras del servicio.', href: '#/terminos' },
    { icono: Cookie, titulo: 'Cookies', vista: 'ajustes', texto: 'Solo almacenamiento local, sin rastreo.', href: '#/cookies' },
  ] },
];

export const MENU_ENLACES = [{ icono: Gem, etiqueta: 'Planes', seccion: 'planes' }, { icono: Users, etiqueta: 'Contacto', seccion: 'cierre' }];
