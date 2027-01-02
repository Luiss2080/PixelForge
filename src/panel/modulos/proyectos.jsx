import { FolderOpen, User, Ruler, HardDrive, Flag, CalendarClock, CheckCircle2, FileEdit, Hammer } from 'lucide-react';
import { PROYECTOS, ESTADOS_PROYECTO, FORMATOS, etiquetaEstado } from '../../datos/proyectos';
import { PLANTILLAS } from '../../datos/plantillas';
import { leerValor } from '../../lib/store';
import { porFechaDesc, porTexto, porNumeroDesc } from '../../lib/lista';
import { formatearFechaHora, formatearPeso, hace } from '../../lib/fechas';
import Boton from '../../components/Boton';
import { serieDiaria, porcentaje } from '../../lib/series';

const claseEstado = (id) => ESTADOS_PROYECTO.find((e) => e.id === id)?.clase ?? '';
const nombreReceta = (id) => leerValor('plantillas', PLANTILLAS).find((p) => p.id === id)?.nombre ?? 'Sin receta';
const pastilla = (id) => <span className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-xs font-extrabold ${claseEstado(id)}`}>{etiquetaEstado(id)}</span>;

const campos = [
  { id: 'nombre', etiqueta: 'Nombre del proyecto', requerido: true, ancho: 'completo', ejemplo: 'Fotos del catálogo de verano' },
  { id: 'cliente', etiqueta: 'Cliente', requerido: true, ejemplo: 'Panadería La Espiga (de ejemplo)' },
  { id: 'ci', etiqueta: 'CI del cliente', requerido: true, patron: /^\d{6,8} [A-Z]{2}$/, mensaje: 'Escribe el CI así: 1234567 SC.', ejemplo: '1234567 SC' },
  { id: 'telefono', etiqueta: 'Teléfono', requerido: true, patron: /^\+591 [67]\d{7}$/, mensaje: 'Usa el formato +591 70000000.', ejemplo: '+591 70000000' },
  { id: 'formato', etiqueta: 'Formato', tipo: 'select', opciones: FORMATOS },
  { id: 'ancho', etiqueta: 'Ancho (px)', tipo: 'number', min: 1, requerido: true },
  { id: 'alto', etiqueta: 'Alto (px)', tipo: 'number', min: 1, requerido: true },
  { id: 'peso', etiqueta: 'Peso (KB)', tipo: 'number', min: 1, requerido: true },
  { id: 'estado', etiqueta: 'Estado', tipo: 'select', opciones: ESTADOS_PROYECTO },
  { id: 'nota', etiqueta: 'Nota', tipo: 'textarea', ancho: 'completo' },
];

export const proyectosConfig = {
  id: 'proyectos', clave: 'proyectos', semilla: PROYECTOS, singular: 'proyecto', plural: 'proyectos', icono: FolderOpen, dibujo: 'proyectos',
  miga: ['Biblioteca', 'Proyectos'], titulo: 'Mis', resaltado: 'proyectos', subtitulo: 'Todas las fotos que estás forjando, con su cliente, medidas y estado.',
  ayudaNuevo: 'Registra el trabajo de un cliente', tipoHistorial: 'edicion',
  accionesExtra: <Boton variante="borde" icono={Hammer} href="#/editor">Abrir el editor</Boton>,
  buscar: (x) => `${x.nombre} ${x.cliente} ${x.ci}`,
  pestanas: { campo: 'estado', opciones: ESTADOS_PROYECTO },
  filtros: [{ campo: 'formato', etiqueta: 'Formato', opciones: FORMATOS }],
  ordenes: [
    { id: 'recientes', etiqueta: 'Más recientes', fn: porFechaDesc('actualizado') },
    { id: 'nombre', etiqueta: 'Nombre (A a Z)', fn: porTexto('nombre') },
    { id: 'cliente', etiqueta: 'Cliente (A a Z)', fn: porTexto('cliente') },
    { id: 'peso', etiqueta: 'Mayor peso', fn: porNumeroDesc('peso') },
  ],
  cifras: (items) => [
    { icono: FolderOpen, etiqueta: 'Proyectos en total', valor: items.length, color: '#3aa0ff', serie: serieDiaria(items, 'actualizado'), nota: 'Movimiento de 7 días' },
    { icono: CheckCircle2, etiqueta: 'Terminados', valor: items.filter((x) => x.estado === 'terminado').length, color: '#1d6fc4', parte: porcentaje(items.filter((x) => x.estado === 'terminado').length, items.length) },
    { icono: FileEdit, etiqueta: 'En borrador', valor: items.filter((x) => x.estado === 'borrador').length, color: '#ffb020', parte: porcentaje(items.filter((x) => x.estado === 'borrador').length, items.length) },
    { icono: HardDrive, etiqueta: 'Peso acumulado', valor: formatearPeso(items.reduce((s, x) => s + x.peso, 0)), color: '#ff5a1f' },
  ],
  columnas: [
    { id: 'nombre', titulo: 'Proyecto', icono: FolderOpen, render: (x) => <span className="font-bold">{x.nombre}</span> },
    { id: 'cliente', titulo: 'Cliente', icono: User, render: (x) => x.cliente },
    { id: 'medidas', titulo: 'Medidas', icono: Ruler, render: (x) => <span className="whitespace-nowrap">{x.ancho} × {x.alto} · {x.formato}</span> },
    { id: 'peso', titulo: 'Peso', icono: HardDrive, render: (x) => <span className="whitespace-nowrap">{formatearPeso(x.peso)}</span> },
    { id: 'estado', titulo: 'Estado', icono: Flag, render: (x) => pastilla(x.estado) },
    { id: 'actualizado', titulo: 'Actualizado', icono: CalendarClock, render: (x) => hace(x.actualizado) },
  ],
  campos,
  nuevo: () => ({ nombre: '', cliente: '', ci: '', telefono: '+591 ', formato: 'JPG', ancho: 1920, alto: 1080, peso: 500, estado: 'borrador', plantillaId: null, nota: '' }),
  alCrear: (v) => ({ ...v, actualizado: new Date().toISOString() }),
  lateralFormulario: (v) => [['Medidas', `${v.ancho || 0} × ${v.alto || 0} px`], ['Peso', formatearPeso(v.peso || 0)], ['Estado', etiquetaEstado(v.estado)]],
  detalle: (x) => ({
    titulo: x.nombre, subtitulo: x.cliente, icono: FolderOpen, tono: x.estado === 'terminado' ? 'acero' : 'brasa',
    lateral: [['Medidas', `${x.ancho} × ${x.alto} px`], ['Formato', x.formato], ['Peso', formatearPeso(x.peso)], ['Estado', etiquetaEstado(x.estado)]],
    secciones: [['CI del cliente', x.ci], ['Teléfono', x.telefono], ['Receta aplicada', nombreReceta(x.plantillaId)], ['Última edición', formatearFechaHora(x.actualizado)], ['Nota', x.nota || 'Sin nota']],
  }),
};
