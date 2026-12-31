import { ArrowRight, Flame } from 'lucide-react';
import Titulo from './Titulo';
import { PLANTILLAS, etiquetaFiltro } from '../datos/plantillas';
import { cssFiltroCompleto, temperaturaForja } from '../filters';

export default function Recetas() {
  const activas = PLANTILLAS.filter((p) => p.estado === 'activa').slice(0, 6);
  return (
    <section id="recetas" className="relative scroll-mt-24 overflow-hidden bg-cal py-20 text-carbon">
      <div className="trama-clara absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Titulo etiqueta="Recetas de forja" titulo="Un clic y tu foto tiene" resaltado="el estilo de tu marca" descripcion="Una receta guarda todos tus ajustes. Úsala en la próxima foto y todas tus imágenes se verán de la misma familia." />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {activas.map((p, i) => (
            <li key={p.id} className="group overflow-hidden rounded-3xl border border-carbon/10 bg-white text-center shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brasa/20">
              <div className="relative aspect-[16/9] overflow-hidden bg-carbon">
                <img src={i % 2 ? '/muestras/taller.svg' : '/muestras/atardecer.svg'} alt={`Vista previa de la receta ${p.nombre}`} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-110" style={{ filter: cssFiltroCompleto(p, p.filtro) }} />
                <span className="absolute left-3 top-3 rounded-full bg-carbon/85 px-3 py-1 text-xs font-bold text-hueso">{p.categoria}</span>
              </div>
              <div className="grid gap-2 p-6">
                <h3 className="text-xl font-extrabold">{p.nombre}</h3>
                <p className="text-carbon/70">{p.descripcion}</p>
                <p className="flex items-center justify-center gap-3 text-sm font-semibold text-carbon/70">
                  <span className="inline-flex items-center gap-1"><Flame className="size-4 text-brasa" aria-hidden="true" />{temperaturaForja(p, p.filtro)}°</span>
                  <span>{etiquetaFiltro(p.filtro)}</span>
                </p>
                <a href={`#/editor?receta=${p.id}`} className="mx-auto mt-2 inline-flex min-h-11 items-center gap-2 rounded-full bg-carbon px-5 text-sm font-bold text-hueso transition hover:bg-brasa">
                  Usar en el editor <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
