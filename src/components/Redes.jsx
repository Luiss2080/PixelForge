import { REDES } from '../lib/redes';
import RedIcono from './RedIcono';

const TAMANOS = {
  sm: 'size-8',
  md: 'size-10',
  lg: 'size-11',
};

// Color propio de cada red, para reconocerlas de un vistazo.
const MARCAS = {
  tiktok: 'bg-black',
  whatsapp: 'bg-[#128c4a]',
  instagram: 'bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#515bd4]',
  facebook: 'bg-[#1877f2]',
  x: 'bg-black',
};

/** Fila de las cinco redes. `tono` claro u oscuro según el fondo donde se use. */
export default function Redes({ tamano = 'md', tono = 'oscuro', className = '' }) {
  const borde = tono === 'oscuro' ? 'border-hueso/25' : 'border-carbon/10';
  return (
    <ul className={`flex flex-wrap items-center justify-center gap-2 ${className}`} aria-label="Redes sociales de ejemplo">
      {REDES.map((r) => (
        <li key={r.id}>
          <a
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${r.nombre}: ${r.usuario} (perfil de ejemplo)`}
            title={`${r.nombre} · perfil de ejemplo`}
            className={`grid ${TAMANOS[tamano]} place-items-center rounded-full border text-white shadow-md transition duration-200 hover:-translate-y-1 hover:rotate-6 hover:scale-110 ${borde} ${MARCAS[r.id] ?? 'bg-carbon'}`}
          >
            <RedIcono id={r.id} className="size-[45%]" />
          </a>
        </li>
      ))}
    </ul>
  );
}
