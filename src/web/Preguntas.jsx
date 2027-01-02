import { useState } from 'react';
import { ChevronDown, CircleHelp } from 'lucide-react';
import Titulo from './Titulo';
import Fondo from '../components/Fondo';
import Dibujo from '../components/Dibujo';
import { PREGUNTAS } from '../datos/preguntas';


export default function Preguntas() {
  const [abierta, setAbierta] = useState(0);
  return (
    <section id="preguntas" className="relative isolate scroll-mt-24 overflow-hidden bg-cal py-20 text-carbon">
      <Fondo tipo="arena" />
      <div className="absolute left-[4%] top-1/3 hidden xl:block"><Dibujo nombre="recetas" className="w-52" /></div>
      <div className="absolute right-[4%] top-1/2 hidden xl:block"><Dibujo nombre="historial" className="w-52" /></div>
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
