import { House } from 'lucide-react';

/** Miga de pan de las páginas interiores. */
export default function Migas({ actual }) {
  return (
    <nav aria-label="Migas de pan" className="mb-6 flex justify-center">
      <ol className="flex items-center gap-2 rounded-full bg-carbon py-1.5 pl-1.5 pr-4 text-xs font-extrabold uppercase tracking-wider text-hueso shadow-lg">
        <li><a href="#/" aria-label="Ir al inicio" className="grid size-7 place-items-center rounded-full fondo-brasa text-white transition hover:scale-110"><House className="size-3.5" aria-hidden="true" /></a></li>
        <li aria-hidden="true" className="text-brasa">/</li>
        <li aria-current="page">{actual}</li>
      </ol>
    </nav>
  );
}
