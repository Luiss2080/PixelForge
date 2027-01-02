import { Layers, Tag, SlidersHorizontal, Wand2, Flame, Repeat, Flag, Sparkles, CheckCircle2 } from 'lucide-react';
import { PLANTILLAS, CATEGORIAS_PLANTILLA, FILTROS, etiquetaFiltro } from '../../datos/plantillas';
import { porFechaDesc, porTexto, porNumeroDesc } from '../../lib/lista';
import { temperaturaForja, nombreTemperatura } from '../../filters';
import { formatearFecha } from '../../lib/fechas';
import Boton from '../../components/Boton';
import { porcentaje } from '../../lib/series';
import { Hammer } from 'lucide-react';

const ESTADOS = [{ id: 'activa', etiqueta: 'Activas' }, { id: 'borrador', etiqueta: 'Borradores' }];
const ETIQ = { activa: 'Activa', borrador: 'Borrador' };
const num = (id, etiqueta, min, max) => ({ id, etiqueta, tipo: 'number', min, requerido: true, max });

export const plantillasConfig = {
  id: 'plantillas', clave: 'plantillas', semilla: PLANTILLAS, singular: 'receta', articulo: 'a', plural: 'recetas', icono: Layers, dibujo: 'recetas',
  miga: ['Biblioteca', 'Recetas'], titulo: 'Recetas de', resaltado: 'forja', subtitulo: 'Conjuntos de ajustes que se aplican a cualquier foto con un clic.',
  ayudaNuevo: 'Define ajustes reutilizables', tipoHistorial: 'plantilla',
  avisoBorrar: 'Los proyectos que ya la usaron conservan su resultado.',
  accionesExtra: <Boton variante="borde" icono={Hammer} href="#/editor">Crear desde el editor</Boton>,
  buscar: (x) => `${x.nombre} ${x.categoria} ${x.descripcion}`,
  pestanas: { campo: 'estado', opciones: ESTADOS },
  filtros: [{ campo: 'categoria', etiqueta: 'Categoría', opciones: CATEGORIAS_PLANTILLA }, { campo: 'filtro', etiqueta: 'Filtro', opciones: FILTROS }],
  ordenes: [
    { id: 'usos', etiqueta: 'Más usadas', fn: porNumeroDesc('usos') },
    { id: 'recientes', etiqueta: 'Más recientes', fn: porFechaDesc('creada') },
    { id: 'nombre', etiqueta: 'Nombre (A a Z)', fn: porTexto('nombre') },
  ],
  cifras: (items) => {
    const top = [...items].sort(porNumeroDesc('usos'))[0];
    return [
      { icono: Layers, etiqueta: 'Recetas en total', valor: items.length, color: '#3aa0ff' },
      { icono: CheckCircle2, etiqueta: 'Activas', valor: items.filter((x) => x.estado === 'activa').length, color: '#1d6fc4', parte: porcentaje(items.filter((x) => x.estado === 'activa').length, items.length) },
      { icono: Repeat, etiqueta: 'Usos acumulados', valor: items.reduce((s, x) => s + x.usos, 0), color: '#ffb020' },
      { icono: Sparkles, etiqueta: 'La más usada', valor: top ? top.nombre : 'Aún ninguna', color: '#ff5a1f', nota: top ? `${top.usos} usos` : undefined },
    ];
  },
  columnas: [
    { id: 'nombre', titulo: 'Receta', icono: Layers, render: (x) => <span className="font-bold">{x.nombre}</span> },
    { id: 'categoria', titulo: 'Categoría', icono: Tag, render: (x) => x.categoria },
    { id: 'ajustes', titulo: 'Ajustes', icono: SlidersHorizontal, render: (x) => <span className="whitespace-nowrap">{x.brillo} · {x.contraste} · {x.saturacion}</span> },
    { id: 'filtro', titulo: 'Filtro', icono: Wand2, render: (x) => etiquetaFiltro(x.filtro) },
    { id: 'temp', titulo: 'Temperatura', icono: Flame, render: (x) => <span className="whitespace-nowrap">{temperaturaForja(x, x.filtro)}° · {nombreTemperatura(temperaturaForja(x, x.filtro))}</span> },
    { id: 'usos', titulo: 'Usos', icono: Repeat, render: (x) => x.usos },
    { id: 'estado', titulo: 'Estado', icono: Flag, render: (x) => <span className={`inline-block rounded-full px-3 py-1 text-xs font-extrabold ${x.estado === 'activa' ? 'bg-emerald-100 text-emerald-800' : 'bg-ambar/20 text-amber-800'}`}>{ETIQ[x.estado]}</span> },
  ],
  campos: [
    { id: 'nombre', etiqueta: 'Nombre de la receta', requerido: true, ancho: 'completo', ejemplo: 'Luz de mediodía' },
    { id: 'categoria', etiqueta: 'Categoría', tipo: 'select', opciones: CATEGORIAS_PLANTILLA },
    { id: 'filtro', etiqueta: 'Filtro de un clic', tipo: 'select', opciones: FILTROS },
    num('brillo', 'Brillo (%)', 40), num('contraste', 'Contraste (%)', 40), num('saturacion', 'Saturación (%)', 0),
    { id: 'tono', etiqueta: 'Tono (°)', tipo: 'number', min: -90 }, num('desenfoque', 'Desenfoque (px)', 0),
    { id: 'estado', etiqueta: 'Estado', tipo: 'select', opciones: [{ id: 'activa', etiqueta: 'Activa' }, { id: 'borrador', etiqueta: 'Borrador' }] },
    { id: 'descripcion', etiqueta: 'Descripción', tipo: 'textarea', ancho: 'completo' },
  ],
  nuevo: () => ({ nombre: '', categoria: 'Retrato', filtro: 'ninguno', brillo: 100, contraste: 100, saturacion: 100, tono: 0, desenfoque: 0, estado: 'borrador', descripcion: '', usos: 0 }),
  alCrear: (v) => ({ ...v, usos: 0, creada: new Date().toISOString() }),
  lateralFormulario: (v) => [['Temperatura', `${temperaturaForja(v, v.filtro)}°`], ['Filtro', etiquetaFiltro(v.filtro)]],
  detalle: (x) => ({
    titulo: x.nombre, subtitulo: x.categoria, icono: Layers, tono: 'acero',
    lateral: [['Temperatura', `${temperaturaForja(x, x.filtro)}° · ${nombreTemperatura(temperaturaForja(x, x.filtro))}`], ['Usos', x.usos], ['Estado', ETIQ[x.estado]]],
    secciones: [['Brillo', `${x.brillo} %`], ['Contraste', `${x.contraste} %`], ['Saturación', `${x.saturacion} %`], ['Tono', `${x.tono}°`], ['Desenfoque', `${x.desenfoque} px`], ['Filtro', etiquetaFiltro(x.filtro)], ['Creada', formatearFecha(x.creada)], ['Descripción', x.descripcion || 'Sin descripción']],
  }),
};
