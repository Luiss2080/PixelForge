import { useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import Boton from '../components/Boton';
import EncabezadoModulo from './EncabezadoModulo';
import Controles from './Controles';
import { Tabla, Paginacion, EstadoVacio } from './Tabla';
import { ModalFormulario, ModalVer, ModalBorrar } from './ModalesCrud';
import { useColeccion, agregarHistorial } from '../lib/store';
import { useSesion } from '../lib/auth';
import { filtrarYOrdenar, contarPor, paginar } from '../lib/lista';
import { HISTORIAL } from '../datos/historial';

const POR_PAGINA = 8;

/** Módulo de lista completo (cifras, control, pestañas, tabla y modales) a partir de una configuración. */
export default function ModuloLista({ config }) {
  const { items, crear, actualizar, borrar } = useColeccion(config.clave, config.semilla);
  const { sesion, permisos } = useSesion();
  const [busqueda, setBusqueda] = useState('');
  const [filtros, setFiltros] = useState({});
  const [orden, setOrden] = useState(config.ordenes[0].id);
  const [pestana, setPestana] = useState('todos');
  const [pagina, setPagina] = useState(1);
  const [modal, setModal] = useState(null);

  const lista = useMemo(() => filtrarYOrdenar(items, {
    busqueda, buscar: config.buscar, filtros,
    pestana: { campo: config.pestanas.campo, valor: pestana },
    orden: config.ordenes.find((o) => o.id === orden).fn,
  }), [items, busqueda, filtros, pestana, orden, config]);
  const conteos = useMemo(() => contarPor(items, config.pestanas.campo), [items, config]);
  const p = paginar(lista, pagina, POR_PAGINA);
  const hayFiltros = Boolean(busqueda) || Object.values(filtros).some(Boolean);
  const quien = sesion?.corto ?? 'Invitado';
  const cerrar = () => setModal(null);
  const registrar = (detalle, nombre) => config.registrar !== false && agregarHistorial(HISTORIAL, { tipo: config.tipoHistorial ?? 'edicion', proyecto: nombre, detalle, usuario: quien });

  const guardar = (v) => {
    if (modal.item) { actualizar(modal.item.id, v); registrar(`Editó ${config.singular === 'proyecto' ? 'el proyecto' : 'la receta'}.`, v.nombre); }
    else { crear(config.alCrear ? config.alCrear(v) : v); registrar(`Creó ${config.singular === 'proyecto' ? 'el proyecto' : 'la receta'}.`, v.nombre); }
    cerrar();
  };
  const confirmarBorrado = () => { borrar(modal.item.id); registrar(`Borró ${config.singular === 'proyecto' ? 'el proyecto' : 'la receta'}.`, modal.item.nombre); cerrar(); setPagina(1); };
  const accion = { onVer: (item) => setModal({ tipo: 'ver', item }), onEditar: (item) => setModal({ tipo: 'form', item }), onBorrar: (item) => setModal({ tipo: 'borrar', item }), permisos };

  return (
    <div className="grid grid-cols-1 gap-5">
      <EncabezadoModulo miga={config.miga} icono={config.icono} titulo={config.titulo} resaltado={config.resaltado} subtitulo={config.subtitulo}
        acciones={<>{config.accionesExtra}{config.puedeCrear !== false && <Boton icono={Plus} disabled={!permisos.puedeEditar} title={permisos.puedeEditar ? undefined : 'Tu rol solo puede mirar'} onClick={() => setModal({ tipo: 'form' })}>Nuev{config.articulo ?? 'o'} {config.singular}</Boton>}</>} />

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {config.cifras(items).map((c) => (
          <li key={c.etiqueta} className="rounded-2xl border-b-4 bg-white p-4 text-center shadow-sm" style={{ borderColor: c.color }}>
            <span className="mx-auto grid size-11 place-items-center rounded-xl text-white" style={{ background: c.color }}><c.icono className="size-5" aria-hidden="true" /></span>
            <p className={`mt-2 break-words font-display font-extrabold leading-tight tabular-nums ${String(c.valor).length > 9 ? 'text-xl' : 'whitespace-nowrap text-3xl'}`}>{c.valor}</p>
            <p className="text-sm font-semibold text-carbon/70">{c.etiqueta}</p>
          </li>
        ))}
      </ul>

      <Controles nombre={config.plural} busqueda={busqueda} onBusqueda={(v) => { setBusqueda(v); setPagina(1); }} filtros={config.filtros} valores={filtros}
        onFiltro={(k, v) => { setFiltros({ ...filtros, [k]: v }); setPagina(1); }} ordenes={config.ordenes} orden={orden} onOrden={(v) => { setOrden(v); setPagina(1); }}
        hayFiltros={hayFiltros} onLimpiar={() => { setBusqueda(''); setFiltros({}); setPagina(1); }} />

      <section className="overflow-hidden rounded-3xl border border-carbon/10 bg-white shadow-sm">
        <div role="tablist" aria-label="Estado" className="flex flex-wrap justify-center gap-2 border-b border-carbon/10 bg-carbon/[0.03] p-3">
          {[{ id: 'todos', etiqueta: 'Todos' }, ...config.pestanas.opciones].map((t) => (
            <button key={t.id} type="button" role="tab" aria-selected={pestana === t.id} onClick={() => { setPestana(t.id); setPagina(1); }}
              className={`inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-bold transition ${pestana === t.id ? 'bg-carbon text-hueso' : 'hover:bg-carbon/10'}`}>
              {t.etiqueta}<span className={`rounded-full px-2 py-0.5 text-xs tabular-nums ${pestana === t.id ? 'bg-ambar text-carbon' : 'bg-carbon/10'}`}>{conteos[t.id] ?? 0}</span>
            </button>
          ))}
        </div>
        {lista.length === 0
          ? <EstadoVacio config={config} filtrado={items.length > 0} permisos={permisos} onNuevo={() => setModal({ tipo: 'form' })} />
          : <Tabla config={config} filas={p.filas} {...accion} />}
        <Paginacion p={p} total={lista.length} onPagina={setPagina} />
      </section>

      {modal?.tipo === 'form' && <ModalFormulario config={config} item={modal.item} onGuardar={guardar} onClose={cerrar} />}
      {modal?.tipo === 'ver' && <ModalVer config={config} item={modal.item} puedeEditar={permisos.puedeEditar} onEditar={() => setModal({ tipo: 'form', item: modal.item })} onClose={cerrar} />}
      {modal?.tipo === 'borrar' && <ModalBorrar config={config} item={modal.item} onConfirmar={confirmarBorrado} onClose={cerrar} />}
    </div>
  );
}
