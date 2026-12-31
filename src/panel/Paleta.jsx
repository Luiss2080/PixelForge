import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Search, CornerDownLeft } from 'lucide-react';
import { useCapa } from '../lib/capas';
import { TODOS_LOS_MODULOS } from './navegacion';

/** Buscador de módulos (Ctrl K). Escape lo cierra sin afectar a otros modales. */
export default function Paleta({ onIr, onClose }) {
  const [q, setQ] = useState('');
  const [indice, setIndice] = useState(0);
  const campo = useRef(null);
  useCapa(onClose);
  useEffect(() => { campo.current?.focus(); }, []);

  const resultados = useMemo(() => {
    const t = q.trim().toLowerCase();
    return TODOS_LOS_MODULOS.filter((m) => !t || `${m.etiqueta} ${m.categoria}`.toLowerCase().includes(t));
  }, [q]);

  const alTeclear = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setIndice((i) => Math.min(i + 1, resultados.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setIndice((i) => Math.max(i - 1, 0)); }
    if (e.key === 'Enter' && resultados[indice]) onIr(resultados[indice].ruta);
  };

  return createPortal(
    <div className="fixed inset-0 z-[90] grid place-items-start justify-items-center bg-carbon/75 p-4 pt-[12vh] backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label="Buscar en el panel" className="w-full max-w-lg animate-subir overflow-hidden rounded-2xl bg-hueso text-carbon shadow-2xl">
        <label className="flex items-center gap-3 border-b border-carbon/10 px-4">
          <Search className="size-5 text-brasa" aria-hidden="true" />
          <input ref={campo} value={q} onChange={(e) => { setQ(e.target.value); setIndice(0); }} onKeyDown={alTeclear} placeholder="Ir a un módulo…" className="h-14 flex-1 bg-transparent text-lg outline-none" aria-label="Buscar módulo" />
          <kbd className="rounded bg-carbon/10 px-2 py-0.5 text-xs font-bold">Esc</kbd>
        </label>
        <ul className="max-h-80 overflow-y-auto p-2">
          {resultados.map((m, i) => (
            <li key={m.id}>
              <button type="button" onMouseEnter={() => setIndice(i)} onClick={() => onIr(m.ruta)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left ${i === indice ? 'bg-brasa/15' : ''}`}>
                <span className="grid size-9 place-items-center rounded-lg bg-carbon text-ambar"><m.icono className="size-4" aria-hidden="true" /></span>
                <span className="flex-1"><span className="block font-bold">{m.etiqueta}</span><span className="text-xs text-carbon/60">{m.categoria}</span></span>
                {i === indice && <CornerDownLeft className="size-4 text-ascua" aria-hidden="true" />}
              </button>
            </li>
          ))}
          {resultados.length === 0 && <li className="p-6 text-center text-carbon/70">No hay módulos con «{q}».</li>}
        </ul>
      </div>
    </div>,
    document.body,
  );
}
