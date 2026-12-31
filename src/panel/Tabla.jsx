import { Eye, Pencil, Trash2, ChevronLeft, ChevronRight, Inbox, Plus } from 'lucide-react';
import Boton from '../components/Boton';

const accion = 'grid size-9 place-items-center rounded-full transition disabled:opacity-35 disabled:hover:bg-transparent';

function Acciones({ item, onVer, onEditar, onBorrar, permisos, config }) {
  return (
    <div className="flex items-center justify-center gap-1">
      <button type="button" className={`${accion} text-acero-osc hover:bg-acero/15`} onClick={() => onVer(item)} aria-label={`Ver ${item.nombre ?? config.singular}`}><Eye className="size-4" /></button>
      {config.puedeEditar !== false && <button type="button" className={`${accion} text-emerald-700 hover:bg-emerald-100`} disabled={!permisos.puedeEditar} title={permisos.puedeEditar ? undefined : 'Tu rol solo puede mirar'} onClick={() => onEditar(item)} aria-label={`Editar ${item.nombre ?? config.singular}`}><Pencil className="size-4" /></button>}
      <button type="button" className={`${accion} text-red-700 hover:bg-red-100`} disabled={!permisos.puedeBorrar} title={permisos.puedeBorrar ? undefined : 'Tu rol no puede borrar'} onClick={() => onBorrar(item)} aria-label={`Borrar ${item.nombre ?? config.singular}`}><Trash2 className="size-4" /></button>
    </div>
  );
}

export function EstadoVacio({ config, onNuevo, filtrado, permisos }) {
  return (
    <div className="grid justify-items-center gap-3 px-4 py-14 text-center">
      <span className="grid size-16 place-items-center rounded-2xl bg-brasa/15 text-ascua"><Inbox className="size-8" aria-hidden="true" /></span>
      <h3 className="text-xl font-extrabold">{filtrado ? 'Nada coincide con tu búsqueda' : `Aún no hay ${config.plural}`}</h3>
      <p className="max-w-sm text-carbon/70">{filtrado ? 'Prueba con otra palabra o quita algún filtro.' : `Crea tu primer ${config.singular} para empezar a trabajar.`}</p>
      {!filtrado && config.puedeCrear !== false && <Boton icono={Plus} disabled={!permisos.puedeEditar} onClick={onNuevo}>Crear {config.singular}</Boton>}
    </div>
  );
}

export function Tabla({ config, filas, ...acc }) {
  return (
    <>
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full text-center">
          <thead>
            <tr className="bg-carbon text-hueso">
              {config.columnas.map((c) => <th key={c.id} scope="col" className="px-3 py-3.5 text-xs font-extrabold uppercase tracking-wider"><span className="inline-flex items-center justify-center gap-1.5"><c.icono className="size-4 text-ambar" aria-hidden="true" />{c.titulo}</span></th>)}
              <th scope="col" className="px-3 py-3.5 text-xs font-extrabold uppercase tracking-wider">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-carbon/10">
            {filas.map((f) => (
              <tr key={f.id} className="transition hover:bg-brasa/5">
                {config.columnas.map((c) => <td key={c.id} className="px-3 py-3 text-sm font-medium">{c.render(f)}</td>)}
                <td className="px-3 py-3"><Acciones item={f} config={config} {...acc} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="grid gap-3 p-3 md:hidden">
        {filas.map((f) => (
          <li key={f.id} className="rounded-2xl border border-carbon/10 bg-white p-4 text-center shadow-sm">
            <dl className="grid gap-2">
              {config.columnas.map((c) => (
                <div key={c.id} className="grid gap-0.5">
                  <dt className="inline-flex items-center justify-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-ascua"><c.icono className="size-3.5" aria-hidden="true" />{c.titulo}</dt>
                  <dd className="break-words text-sm font-semibold">{c.render(f)}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-3 border-t border-carbon/10 pt-3"><Acciones item={f} config={config} {...acc} /></div>
          </li>
        ))}
      </ul>
    </>
  );
}

export function Paginacion({ p, total, onPagina }) {
  if (total === 0) return null;
  const numeros = Array.from({ length: p.paginas }, (_, i) => i + 1);
  const b = 'grid size-10 place-items-center rounded-full text-sm font-bold transition disabled:opacity-35';
  return (
    <nav aria-label="Paginación" className="flex flex-col items-center justify-between gap-3 border-t border-carbon/10 px-4 py-3 sm:flex-row">
      <p className="text-sm text-carbon/70">Mostrando <strong>{p.desde}–{p.hasta}</strong> de <strong>{total}</strong></p>
      <div className="flex items-center gap-1">
        <button type="button" className={`${b} hover:bg-carbon/10`} disabled={p.pagina === 1} onClick={() => onPagina(p.pagina - 1)} aria-label="Página anterior"><ChevronLeft className="size-5" /></button>
        {numeros.map((n) => <button key={n} type="button" aria-current={n === p.pagina ? 'page' : undefined} onClick={() => onPagina(n)} className={`${b} ${n === p.pagina ? 'fondo-brasa text-white' : 'hover:bg-carbon/10'}`}>{n}</button>)}
        <button type="button" className={`${b} hover:bg-carbon/10`} disabled={p.pagina === p.paginas} onClick={() => onPagina(p.pagina + 1)} aria-label="Página siguiente"><ChevronRight className="size-5" /></button>
      </div>
    </nav>
  );
}
