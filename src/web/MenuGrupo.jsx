import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

/** Grupo desplegable de la navegación: panel con ítems de icono, título y descripción corta. */
export default function MenuGrupo({ grupo, abierto, onAlternar, onCerrar, onElegir }) {
  const caja = useRef(null);
  useEffect(() => {
    if (!abierto) return undefined;
    const fuera = (e) => !caja.current?.contains(e.target) && onCerrar();
    const tecla = (e) => { if (e.key === 'Escape') { onCerrar(); caja.current?.querySelector('button')?.focus(); } };
    document.addEventListener('pointerdown', fuera);
    document.addEventListener('keydown', tecla);
    return () => { document.removeEventListener('pointerdown', fuera); document.removeEventListener('keydown', tecla); };
  }, [abierto, onCerrar]);

  return (
    <div ref={caja} className="relative" onMouseEnter={() => !abierto && onAlternar(true)} onMouseLeave={onCerrar}>
      <button type="button" aria-expanded={abierto} aria-haspopup="true" onClick={() => onAlternar(!abierto)}
        className={`flex min-h-11 items-center gap-1 rounded-full px-3.5 text-sm font-bold transition ${abierto ? 'bg-hueso/10 text-ambar' : 'text-hueso/85 hover:text-ambar'}`}>
        {grupo.etiqueta}<ChevronDown className={`size-4 transition duration-200 ${abierto ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {abierto && (
        <div className="absolute left-1/2 top-full z-50 w-[22rem] -translate-x-1/2 pt-2">
          <ul className="animate-subir overflow-hidden rounded-2xl border border-hueso/15 bg-ceniza p-2 shadow-2xl shadow-black/60 ring-1 ring-brasa/30">
            {grupo.items.map((it) => (
              <li key={it.titulo}>
                <button type="button" onClick={() => onElegir(it)} className="group flex w-full items-center gap-3 rounded-xl p-2.5 text-left transition hover:bg-hueso/10">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-hueso/10 text-ambar transition group-hover:fondo-brasa group-hover:text-white"><it.icono className="size-5" aria-hidden="true" /></span>
                  <span className="min-w-0"><span className="block font-bold text-hueso">{it.titulo}</span><span className="block text-xs text-tiza">{it.texto}</span></span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
