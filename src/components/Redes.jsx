import { REDES } from '../lib/redes';
import RedIcono from './RedIcono';

const TAMANOS = {
  sm: 'size-8',
  md: 'size-10',
  lg: 'size-11',
};

/** Fila de las cinco redes. `tono` claro u oscuro según el fondo donde se use. */
export default function Redes({ tamano = 'md', tono = 'oscuro', className = '' }) {
  const colores = tono === 'oscuro'
    ? 'border-hueso/20 bg-hueso/5 text-hueso hover:border-ambar hover:bg-ambar hover:text-carbon'
    : 'border-carbon/15 bg-carbon/5 text-carbon hover:border-brasa hover:bg-brasa hover:text-white';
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
            className={`grid ${TAMANOS[tamano]} place-items-center rounded-full border transition duration-200 hover:-translate-y-0.5 ${colores}`}
          >
            <RedIcono id={r.id} className="size-[45%]" />
          </a>
        </li>
      ))}
    </ul>
  );
}
