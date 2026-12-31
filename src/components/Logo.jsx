/** Marca: yunque hecho de píxeles al rojo vivo + nombre. */
export function Marca({ className = 'size-9' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="pf-brasa" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffb020" />
          <stop offset="1" stopColor="#ff5a1f" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill="#241b15" />
      <path d="M10 38h44l-6 11H16z" fill="url(#pf-brasa)" />
      <rect x="22" y="23" width="8" height="8" fill="#ffb020" />
      <rect x="32" y="15" width="8" height="8" fill="#ff5a1f" />
      <rect x="41" y="27" width="6" height="6" fill="#3aa0ff" />
      <rect x="14" y="27" width="5" height="5" fill="#ff5a1f" opacity=".7" />
    </svg>
  );
}

export default function Logo({ claro = false, sobreBrasa = false, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 font-display text-xl font-extrabold tracking-tight ${claro || sobreBrasa ? 'text-carbon' : 'text-hueso'} ${className}`}>
      <Marca />
      <span>Pixel<span className={sobreBrasa ? 'text-white' : 'texto-brasa'}>Forge</span></span>
    </span>
  );
}
