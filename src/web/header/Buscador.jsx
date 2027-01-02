import { useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Search, CornerDownLeft } from 'lucide-react';
import { useCapa } from '../../lib/capas';
import { useTrampaFoco } from '../../lib/foco';
import { leerValor } from '../../lib/store';
import { MENU_GRUPOS, MENU_ENLACES } from '../../datos/menuWeb';
import { PLANTILLAS } from '../../datos/plantillas';
import { FAQ } from '../../datos/faq';

const sinTildes = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

function indice() {
  return [
    ...MENU_GRUPOS.flatMap((g) => g.items.map((it) => ({ ...it, grupo: g.etiqueta }))),
    ...MENU_ENLACES.map((e) => ({ ...e, titulo: e.etiqueta, grupo: 'Sección' })),
    ...leerValor('plantillas', PLANTILLAS).filter((r) => r.estado === 'activa').map((r) => ({ icono: Search, titulo: r.nombre, texto: r.descripcion, grupo: 'Receta', href: `#/editor?receta=${r.id}` })),
    ...FAQ.map((f) => ({ icono: f.icono, titulo: f.pregunta, texto: f.respuesta, grupo: 'Pregunta', seccion: 'preguntas' })),
  ];
}

/** Buscador del sitio (Ctrl K): secciones, recetas y preguntas. */
export default function Buscador({ onElegir, onClose }) {
  const [q, setQ] = useState('');
  const [n, setN] = useState(0);
  const caja = useRef(null);
  useCapa(onClose);
  useTrampaFoco(caja);
  const todo = useMemo(() => indice(), []);
  const lista = useMemo(() => todo.filter((x) => sinTildes(`${x.titulo} ${x.texto ?? ''} ${x.grupo}`).includes(sinTildes(q.trim()))).slice(0, 7), [todo, q]);
  const teclas = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setN((i) => Math.min(i + 1, lista.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setN((i) => Math.max(i - 1, 0)); }
    if (e.key === 'Enter' && lista[n]) { e.preventDefault(); onElegir(lista[n]); }
  };
  return createPortal(
    <div className="fixed inset-0 z-[95] grid place-items-start justify-items-center bg-carbon/80 p-4 pt-[10vh] backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={caja} role="dialog" aria-modal="true" aria-label="Buscar en PixelForge" className="w-full max-w-xl animate-subir overflow-hidden rounded-3xl bg-hueso text-carbon shadow-2xl">
        <label className="flex items-center gap-3 border-b-2 border-brasa px-4">
          <Search className="size-5 text-brasa" aria-hidden="true" />
          <input autoFocus value={q} onChange={(e) => { setQ(e.target.value); setN(0); }} onKeyDown={teclas} aria-label="Buscar" placeholder="Busca recetas, secciones o preguntas…" className="h-14 min-w-0 flex-1 bg-transparent text-lg outline-none" />
          <kbd className="rounded bg-carbon/10 px-2 py-0.5 text-xs font-bold">Esc</kbd>
        </label>
        <ul className="max-h-[55vh] overflow-y-auto p-2">
          {lista.map((x, i) => (
            <li key={`${x.grupo}-${x.titulo}`}>
              <button type="button" onMouseEnter={() => setN(i)} onClick={() => onElegir(x)} className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left ${i === n ? 'bg-brasa/15' : ''}`}>
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-carbon text-ambar"><x.icono className="size-4" aria-hidden="true" /></span>
                <span className="min-w-0 flex-1"><span className="block font-bold">{x.titulo}</span><span className="block text-xs text-carbon/60">{x.grupo}</span></span>
                {i === n && <CornerDownLeft className="size-4 shrink-0 text-ascua" aria-hidden="true" />}
              </button>
            </li>
          ))}
          {lista.length === 0 && <li className="p-6 text-center text-carbon/70">Sin resultados para «{q}». Prueba con «retrato» o «formatos».</li>}
        </ul>
      </div>
    </div>,
    document.body,
  );
}
