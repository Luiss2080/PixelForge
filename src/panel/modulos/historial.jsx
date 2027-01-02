import { History, CalendarClock, Tag, FolderOpen, FileText, User, Download, Pencil, Clock3 } from 'lucide-react';
import { HISTORIAL, TIPOS_HISTORIAL, etiquetaTipo } from '../../datos/historial';
import { porFechaDesc, porTexto } from '../../lib/lista';
import { formatearFechaHora, hace } from '../../lib/fechas';
import { serieDiaria, porcentaje } from '../../lib/series';

export const historialConfig = {
  id: 'historial', clave: 'historial', semilla: HISTORIAL, singular: 'registro', plural: 'actividad', icono: History, dibujo: 'historial',
  miga: ['Actividad', 'Historial'], titulo: 'Historial de', resaltado: 'actividad', subtitulo: 'Cada edición, exportación y sesión queda anotada con su hora de Bolivia.',
  puedeCrear: false, puedeEditar: false, registrar: false,
  avisoBorrar: 'Se quitará del historial de este navegador.',
  buscar: (x) => `${x.proyecto} ${x.detalle} ${x.usuario}`,
  pestanas: { campo: 'tipo', opciones: TIPOS_HISTORIAL },
  filtros: [{ campo: 'usuario', etiqueta: 'Persona', opciones: ['Mariana Roca', 'Diego Parada', 'Invitado'] }],
  ordenes: [
    { id: 'recientes', etiqueta: 'Más recientes', fn: porFechaDesc('fecha') },
    { id: 'proyecto', etiqueta: 'Proyecto (A a Z)', fn: porTexto('proyecto') },
    { id: 'usuario', etiqueta: 'Persona (A a Z)', fn: porTexto('usuario') },
  ],
  cifras: (items) => [
    { icono: History, etiqueta: 'Movimientos', valor: items.length, color: '#3aa0ff', serie: serieDiaria(items, 'fecha'), nota: 'Últimos 7 días con actividad' },
    { icono: Download, etiqueta: 'Exportaciones', valor: items.filter((x) => x.tipo === 'exportacion').length, color: '#1d6fc4', parte: porcentaje(items.filter((x) => x.tipo === 'exportacion').length, items.length) },
    { icono: Pencil, etiqueta: 'Ediciones', valor: items.filter((x) => x.tipo === 'edicion').length, color: '#ffb020', parte: porcentaje(items.filter((x) => x.tipo === 'edicion').length, items.length) },
    { icono: Clock3, etiqueta: 'Última actividad', valor: items.length ? hace([...items].sort(porFechaDesc('fecha'))[0].fecha) : 'Sin actividad', color: '#ff5a1f' },
  ],
  columnas: [
    { id: 'fecha', titulo: 'Fecha', icono: CalendarClock, render: (x) => <span className="whitespace-nowrap">{formatearFechaHora(x.fecha)}</span> },
    { id: 'tipo', titulo: 'Tipo', icono: Tag, render: (x) => <span className="inline-block rounded-full bg-carbon/10 px-3 py-1 text-xs font-extrabold">{etiquetaTipo(x.tipo)}</span> },
    { id: 'proyecto', titulo: 'Sobre', icono: FolderOpen, render: (x) => <span className="font-bold">{x.proyecto}</span> },
    { id: 'detalle', titulo: 'Detalle', icono: FileText, render: (x) => x.detalle },
    { id: 'usuario', titulo: 'Persona', icono: User, render: (x) => x.usuario },
  ],
  campos: [],
  detalle: (x) => ({
    titulo: x.proyecto, subtitulo: etiquetaTipo(x.tipo), icono: History, tono: 'carbon',
    lateral: [['Tipo', etiquetaTipo(x.tipo)], ['Persona', x.usuario]],
    secciones: [['Fecha y hora (Bolivia)', formatearFechaHora(x.fecha)], ['Hace', hace(x.fecha)], ['Detalle', x.detalle]],
  }),
};
