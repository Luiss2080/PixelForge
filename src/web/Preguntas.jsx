import { useState } from 'react';
import { ChevronDown, CircleHelp } from 'lucide-react';
import Titulo from './Titulo';
import { PREGUNTAS } from '../datos/preguntas';


export default function Preguntas() {
  const [abierta, setAbierta] = useState(0);
  return (
    <section id="preguntas" className="relative scroll-mt-24 overflow-hidden bg-cal py-20 text-carbon">
      <div className="trama-clara absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
        <Titulo etiqueta="Preguntas" titulo="Lo que más nos" resaltado="preguntan" />
        <ul className="mt-10 grid gap-3">
          {PREGUNTAS.map(([p, r], i) => {
            const activa = abierta === i;
            return (
              <li key={p} className="overflow-hidden rounded-2xl border border-carbon/10 bg-white shadow-sm">
                <h3>
                  <button type="button" aria-expanded={activa} onClick={() => setAbierta(activa ? -1 : i)} className="flex w-full items-center gap-3 px-5 py-4 text-left text-lg font-bold">
                    <CircleHelp className="size-6 shrink-0 text-brasa" aria-hidden="true" />
                    <span className="flex-1">{p}</span>
                    <ChevronDown className={`size-5 shrink-0 transition ${activa ? 'rotate-180 text-brasa' : ''}`} aria-hidden="true" />
                  </button>
                </h3>
                {activa && <p className="animate-subir border-t border-carbon/10 px-5 py-4 text-carbon/80">{r}</p>}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
