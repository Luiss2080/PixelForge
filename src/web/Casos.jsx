import { Flame } from 'lucide-react';
import Titulo from './Titulo';
import Fondo from '../components/Fondo';
import Aparece from '../components/Aparece';
import { CASOS } from '../datos/casos';

export default function Casos() {
  return (
    <section id="casos" className="relative isolate scroll-mt-24 overflow-hidden bg-hueso py-20 text-carbon">
      <Fondo tipo="clara" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Titulo etiqueta="Casos de uso" titulo="Un taller distinto" resaltado="para cada oficio" descripcion="Así se resuelve el día a día según lo que haces con tus fotos." />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CASOS.map(({ rol, icono: Icono, problema, solucion, receta, color }, i) => (
            <Aparece como="li" key={rol} retraso={i * 110}>
              <article className="barrido group flex h-full flex-col items-center rounded-3xl border border-carbon/10 bg-white p-7 text-center shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <span className={`grid size-16 place-items-center rounded-full bg-gradient-to-br text-white ring-4 ring-cal ${color}`}><Icono className="size-8 animate-bambolear" aria-hidden="true" /></span>
                <h3 className="mt-4 text-xl font-extrabold">{rol}</h3>
                <p className="mt-2 font-semibold text-ascua">{problema}</p>
                <p className="mt-2 flex-1 text-carbon/75">{solucion}</p>
                <p className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-carbon px-3 py-1 text-xs font-bold text-hueso"><Flame className="size-3.5 text-ambar" aria-hidden="true" />{receta}</p>
              </article>
            </Aparece>
          ))}
        </ul>
      </div>
    </section>
  );
}
