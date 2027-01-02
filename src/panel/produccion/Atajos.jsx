import { ArrowRight } from 'lucide-react';
import Dibujo from '../../components/Dibujo';
import Aparece from '../../components/Aparece';

const ATAJOS = [
  ['lote', 'Lote de forja', 'Una receta para hasta 20 fotos y descarga en serie.', '#/panel/lote'],
  ['formatos', 'Kit de formatos', 'Medidas para cada red con el sello de tu marca.', '#/panel/formatos'],
];

/** Accesos del resumen a las herramientas de producción. */
export default function Atajos() {
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {ATAJOS.map(([dibujo, titulo, texto, href], i) => (
        <Aparece como="li" key={dibujo} retraso={i * 120}>
          <a href={href} className="barrido group flex h-full items-center gap-4 rounded-3xl bg-gradient-to-br from-carbon to-hierro p-5 text-hueso shadow-lg transition duration-300 hover:-translate-y-1">
            <Dibujo nombre={dibujo} className="w-24 shrink-0 sm:w-28" />
            <span className="min-w-0 flex-1"><span className="block font-display text-xl font-extrabold">{titulo}</span><span className="text-sm text-hueso/75">{texto}</span></span>
            <ArrowRight className="size-5 shrink-0 text-ambar transition group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </Aparece>
      ))}
    </ul>
  );
}
