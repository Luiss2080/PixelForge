import { ChevronRight } from 'lucide-react';
import { FAQ } from '../../datos/faq';

/** Preguntas frecuentes como tarjetas con icono y chevron. `horizontal` para celular. */
export default function FaqLista({ actual, onElegir, horizontal = false }) {
  return (
    <ul className={horizontal ? 'sin-barra flex gap-2 overflow-x-auto px-3 pb-2' : 'grid gap-2 p-3'} aria-label="Preguntas frecuentes">
      {FAQ.map((f) => {
        const activa = actual === f.id;
        return (
          <li key={f.id} className={horizontal ? 'shrink-0' : ''}>
            <button type="button" onClick={() => onElegir(f)} aria-current={activa ? 'true' : undefined}
              className={`group flex w-full items-center gap-3 rounded-2xl border p-2.5 text-left text-sm font-bold transition ${horizontal ? 'max-w-64' : ''} ${activa ? 'border-brasa bg-brasa/15' : 'border-hueso/10 bg-hueso/5 hover:border-ambar/60 hover:bg-hueso/10'}`}>
              <span className={`grid size-9 shrink-0 place-items-center rounded-xl ${activa ? 'fondo-brasa text-white' : 'bg-hueso/10 text-ambar'}`}><f.icono className="size-4" aria-hidden="true" /></span>
              <span className="min-w-0 flex-1 leading-snug">{f.pregunta}</span>
              {!horizontal && <ChevronRight className="size-4 shrink-0 text-tiza transition group-hover:translate-x-0.5" aria-hidden="true" />}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
