import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

/** Antes/después: la imagen original a la izquierda y la forjada a la derecha, con tirador arrastrable. */
export default function Comparador({ src, filtro, alt, inicio = 50, className = '' }) {
  const [pos, setPos] = useState(inicio);
  const caja = useRef(null);

  const mover = (clientX) => {
    const r = caja.current.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <div
      ref={caja}
      className={`group relative aspect-[16/10] w-full touch-none select-none overflow-hidden rounded-2xl bg-carbon ${className}`}
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); mover(e.clientX); }}
      onPointerMove={(e) => e.buttons && mover(e.clientX)}
    >
      <img src={src} alt={alt} draggable="false" className="absolute inset-0 size-full object-cover" style={{ filter: filtro }} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={src} alt="" aria-hidden="true" draggable="false" className="size-full object-cover" />
      </div>
      <span className="absolute left-3 top-3 rounded-full bg-carbon/80 px-3 py-1 text-xs font-bold text-hueso">Antes</span>
      <span className="absolute right-3 top-3 rounded-full bg-brasa px-3 py-1 text-xs font-bold text-white">Forjada</span>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_14px_3px_rgba(255,176,32,.9)]" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-carbon shadow-lg">
          <MoveHorizontal className="size-5" aria-hidden="true" />
        </span>
      </div>
      <input
        type="range" min="0" max="100" value={Math.round(pos)} onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Mover la línea entre antes y después" className="sr-only"
      />
    </div>
  );
}
