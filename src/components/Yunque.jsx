/** El yunque de PixelForge: martillo que golpea, lingote al rojo y chispas de píxeles. */
export default function Yunque({ className = 'w-56' }) {
  return (
    <svg viewBox="0 0 220 170" className={`overflow-visible ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id="yq-acero" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fc9ff" />
          <stop offset=".45" stopColor="#3aa0ff" />
          <stop offset="1" stopColor="#12457a" />
        </linearGradient>
        <linearGradient id="yq-brasa" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffb020" />
          <stop offset="1" stopColor="#ff5a1f" />
        </linearGradient>
      </defs>
      <ellipse cx="108" cy="160" rx="80" ry="8" fill="#000" opacity=".35" />
      <path d="M38 98h118c14 0 30 4 44 14-20 6-34 8-46 8-6 6-14 10-22 12v12l22 14H52l22-14v-12c-18-4-30-14-36-34z" fill="url(#yq-acero)" />
      <path d="M38 98h118c14 0 30 4 44 14H46z" fill="#fff" opacity=".22" />
      <rect x="66" y="84" width="62" height="14" rx="3" fill="url(#yq-brasa)" className="animate-latir" />
      <g className="animate-destello" style={{ transformOrigin: '98px 84px' }}>
        {[[98, 52], [66, 58], [130, 56], [52, 76], [146, 78], [82, 40], [120, 36]].map(([x, y], i) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={i % 2 ? 6 : 9} height={i % 2 ? 6 : 9} fill={['#ffb020', '#ff5a1f', '#3aa0ff'][i % 3]} />
        ))}
      </g>
      <g className="animate-martillo" style={{ transformOrigin: '196px 66px' }}>
        <rect x="108" y="62" width="92" height="9" rx="4" fill="#b7793f" />
        <rect x="84" y="44" width="34" height="40" rx="6" fill="#4a3b31" />
        <rect x="84" y="44" width="34" height="9" rx="4" fill="#7a6555" />
        <rect x="84" y="76" width="34" height="8" rx="3" fill="#ffb020" />
      </g>
    </svg>
  );
}
