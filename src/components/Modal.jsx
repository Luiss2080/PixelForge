import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

// Pila de modales abiertos: Escape cierra solo el de encima.
const pila = [];
let escuchando = false;

function alTeclear(e) {
  if (e.key === 'Escape' && pila.length) {
    e.stopPropagation();
    pila[pila.length - 1].current?.();
  }
}

export function useCapa(onClose) {
  const ref = useRef(onClose);
  ref.current = onClose;
  useEffect(() => {
    pila.push(ref);
    if (!escuchando) { window.addEventListener('keydown', alTeclear, true); escuchando = true; }
    return () => {
      pila.splice(pila.indexOf(ref), 1);
      if (!pila.length) { window.removeEventListener('keydown', alTeclear, true); escuchando = false; }
    };
  }, []);
}

const TONOS = {
  brasa: 'from-ambar via-brasa to-ascua text-white',
  acero: 'from-acero via-acero-osc to-[#12457a] text-white',
  peligro: 'from-[#ef4444] via-[#c81e1e] to-[#7f1313] text-white',
  carbon: 'from-hierro via-ceniza to-carbon text-hueso',
};

/** Modal de dos columnas: panel de color con icono y datos, y contenido al lado. */
export default function Modal({ titulo, subtitulo, icono: Icono, tono = 'brasa', lateral, children, pie, onClose, ancho = 'max-w-4xl' }) {
  useCapa(onClose);
  const cierre = useRef(null);
  useEffect(() => { cierre.current?.focus(); }, []);

  return createPortal(
    <div className="fixed inset-0 z-[80] grid place-items-center overflow-y-auto bg-carbon/80 p-3 backdrop-blur-sm sm:p-6" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <section role="dialog" aria-modal="true" aria-label={titulo} className={`relative grid w-full ${ancho} animate-subir overflow-hidden rounded-3xl bg-hueso text-carbon shadow-2xl shadow-black/50 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]`}>
        <aside className={`relative flex flex-col items-center justify-center gap-4 overflow-hidden bg-gradient-to-br p-7 text-center ${TONOS[tono]}`}>
          <div className="trama-pixeles absolute inset-0 opacity-60" aria-hidden="true" />
          <span className="relative grid size-16 place-items-center rounded-2xl bg-white/20 ring-1 ring-white/30">{Icono && <Icono className="size-8" aria-hidden="true" />}</span>
          <div className="relative">
            <h2 className="text-2xl font-extrabold leading-tight">{titulo}</h2>
            {subtitulo && <p className="mt-1 text-sm opacity-90">{subtitulo}</p>}
          </div>
          {lateral && <div className="relative w-full">{lateral}</div>}
        </aside>
        <div className="flex min-w-0 flex-col gap-4 p-6 sm:p-8">
          <button ref={cierre} type="button" onClick={onClose} aria-label="Cerrar" className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-carbon/10 text-carbon transition hover:bg-brasa hover:text-white md:bg-carbon/5">
            <X className="size-5" />
          </button>
          <div className="flex-1 pt-2 md:pt-4">{children}</div>
          {pie && <div className="flex flex-wrap items-center justify-center gap-2 border-t border-carbon/10 pt-4">{pie}</div>}
        </div>
      </section>
    </div>,
    document.body,
  );
}
