import { Search, ArrowDownUp, FilterX, SlidersHorizontal } from 'lucide-react';
import Boton from '../components/Boton';

const sel = 'min-h-11 w-full rounded-xl border border-carbon/20 bg-white px-3 text-sm font-semibold focus:border-brasa focus:outline-none focus:ring-2 focus:ring-brasa/30';

/** Bloque «Control de…»: búsqueda, filtros y «Ordenar por» que actúan sobre toda la lista. */
export default function Controles({ nombre, busqueda, onBusqueda, filtros, valores, onFiltro, ordenes, orden, onOrden, onLimpiar, hayFiltros }) {
  return (
    <section aria-label={`Control de ${nombre}`} className="rounded-3xl border border-carbon/10 bg-white p-4 shadow-sm">
      <h2 className="mb-3 flex items-center justify-center gap-2 text-lg font-extrabold"><SlidersHorizontal className="size-5 text-brasa" aria-hidden="true" />Control de {nombre}</h2>
      <div className={`grid gap-3 sm:grid-cols-2 ${filtros.length > 1 ? 'lg:grid-cols-[2fr_1fr_1fr_1.4fr]' : 'lg:grid-cols-4'}`}>
        <label className={`relative block ${filtros.length > 1 ? '' : 'lg:col-span-2'}`}>
          <span className="sr-only">Buscar</span>
          <Search className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-carbon/50" aria-hidden="true" />
          <input type="search" value={busqueda} onChange={(e) => onBusqueda(e.target.value)} placeholder={`Buscar ${nombre}…`} className={`${sel} pl-10`} />
        </label>
        {filtros.map((f) => (
          <label key={f.campo} className="block"><span className="sr-only">{f.etiqueta}</span>
            <select className={sel} value={valores[f.campo] ?? ''} onChange={(e) => onFiltro(f.campo, e.target.value)}>
              <option value="">{f.etiqueta}: todos</option>
              {f.opciones.map((o) => <option key={o.id ?? o} value={o.id ?? o}>{o.etiqueta ?? o}</option>)}
            </select>
          </label>
        ))}
        <label className="flex items-center gap-2 text-sm font-bold"><ArrowDownUp className="size-5 shrink-0 text-brasa" aria-hidden="true" /><span className="shrink-0">Ordenar por</span>
          <select className={sel} value={orden} onChange={(e) => onOrden(e.target.value)}>{ordenes.map((o) => <option key={o.id} value={o.id}>{o.etiqueta}</option>)}</select>
        </label>
        {hayFiltros && <Boton variante="suave" icono={FilterX} onClick={onLimpiar}>Limpiar</Boton>}
      </div>
    </section>
  );
}
