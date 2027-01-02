const R = 20;
const LARGO = 2 * Math.PI * R;

/** Anillo de proporción (0 a 100) con el trazo animado. */
export default function Anillo({ parte, color = '#ff5a1f', className = 'size-14', etiqueta }) {
  const p = Math.max(0, Math.min(100, Math.round(parte)));
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label={etiqueta ?? `${p} %`}>
      <circle cx="24" cy="24" r={R} fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="6" />
      {p > 0 && (
        <circle cx="24" cy="24" r={R} fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" transform="rotate(-90 24 24)"
          strokeDasharray={`${(LARGO * p) / 100} ${LARGO}`} className="animate-trazo" style={{ '--largo': (LARGO * p) / 100 }} />
      )}
      <text x="24" y="28" textAnchor="middle" className="fill-current font-display text-[11px] font-extrabold">{p}%</text>
    </svg>
  );
}

/** Minigráfico de barras: una barra por dato, la última resaltada. */
export function Barritas({ datos, color = '#ff5a1f', etiqueta, className = 'h-12' }) {
  const maximo = Math.max(1, ...datos);
  return (
    <div role="img" aria-label={etiqueta} className={`flex items-end gap-1 ${className}`}>
      {datos.map((d, i) => (
        <span key={i} className="w-2 origin-bottom animate-subir rounded-t" style={{ height: `${Math.max(12, (d / maximo) * 100)}%`, background: color, opacity: i === datos.length - 1 ? 1 : 0.45, animationDelay: `${i * 70}ms` }} />
      ))}
    </div>
  );
}
