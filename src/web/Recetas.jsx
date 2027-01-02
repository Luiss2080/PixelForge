import { ArrowRight } from 'lucide-react';
import Titulo from './Titulo';
import Fondo from '../components/Fondo';
import Aparece from '../components/Aparece';
import Termometro from '../components/Termometro';
import { PLANTILLAS, etiquetaFiltro } from '../datos/plantillas';
import { cssFiltroCompleto, temperaturaForja } from '../filters';

export default function Recetas() {
  const activas = PLANTILLAS.filter((p) => p.estado === 'activa').slice(0, 6);
  return (
    <section id="recetas" className="relative isolate scroll-mt-24 overflow-hidden bg-cal py-20 text-carbon">
      <Fondo tipo="arena" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Titulo etiqueta="Recetas de forja" titulo="Un clic y tu foto tiene" resaltado="el estilo de tu marca" descripcion="Una receta guarda todos tus ajustes. Úsala en la próxima foto y todas tus imágenes se verán de la misma familia." />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {activas.map((p, i) => (
            <Aparece como="li" key={p.id} retraso={(i % 3) * 110}>
              <article className="group h-full overflow-hidden rounded-3xl border border-carbon/10 bg-white text-center shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brasa/20">
              <div className="barrido aspect-[16/9] bg-carbon">
                <img src={i % 2 ? '/muestras/taller.svg' : '/muestras/atardecer.svg'} alt={`Vista previa de la receta ${p.nombre}`} className="size-full object-cover transition duration-500 group-hover:scale-110" style={{ filter: cssFiltroCompleto(p, p.filtro) }} />
                <span className="absolute left-3 top-3 rounded-full bg-carbon/85 px-3 py-1 text-xs font-bold text-hueso">{p.categoria}</span>
              </div>
              <div className="grid gap-2 p-6">
                <h3 className="text-xl font-extrabold">{p.nombre}</h3>
                <p className="text-carbon/70">{p.descripcion}</p>
                <p className="text-sm font-semibold text-carbon/70">{etiquetaFiltro(p.filtro)}</p>
                <Termometro valor={temperaturaForja(p, p.filtro)} />
                <a href={`#/editor?receta=${p.id}`} className="mx-auto mt-2 inline-flex min-h-11 items-center gap-2 rounded-full bg-carbon px-5 text-sm font-bold text-hueso transition hover:bg-brasa">
                  Usar en el editor <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </div>
              </article>
            </Aparece>
          ))}
        </ul>
      </div>
    </section>
  );
}
