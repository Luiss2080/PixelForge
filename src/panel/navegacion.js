import { LayoutDashboard, Hammer, FolderOpen, Layers, History, Settings, Warehouse, Library, Activity, UserCog } from 'lucide-react';

export const CATEGORIAS = [
  { id: 'taller', titulo: 'Taller', subtitulo: 'Resumen y editor', icono: Warehouse, modulos: [
    { id: 'resumen', ruta: '/panel', etiqueta: 'Resumen', icono: LayoutDashboard },
    { id: 'editor', ruta: '/editor', etiqueta: 'Editor', icono: Hammer },
  ] },
  { id: 'biblioteca', titulo: 'Biblioteca', subtitulo: 'Proyectos y recetas', icono: Library, modulos: [
    { id: 'proyectos', ruta: '/panel/proyectos', etiqueta: 'Proyectos', icono: FolderOpen, contar: 'proyectos' },
    { id: 'plantillas', ruta: '/panel/recetas', etiqueta: 'Recetas', icono: Layers, contar: 'plantillas' },
  ] },
  { id: 'actividad', titulo: 'Actividad', subtitulo: 'Todo lo que pasó', icono: Activity, modulos: [
    { id: 'historial', ruta: '/panel/historial', etiqueta: 'Historial', icono: History, contar: 'historial' },
  ] },
  { id: 'cuenta', titulo: 'Cuenta', subtitulo: 'Perfil y datos', icono: UserCog, modulos: [
    { id: 'ajustes', ruta: '/panel/ajustes', etiqueta: 'Ajustes', icono: Settings },
  ] },
];

export const TODOS_LOS_MODULOS = CATEGORIAS.flatMap((c) => c.modulos.map((m) => ({ ...m, categoria: c.titulo })));
export const moduloDeRuta = (camino) => TODOS_LOS_MODULOS.find((m) => m.ruta === camino);
