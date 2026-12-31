import { useMemo } from 'react';

/** Chispas de forja que suben desde abajo. Puro adorno: aria-hidden y se detiene con movimiento reducido. */
export default function Chispas({ cantidad = 18, className = '' }) {
  const chispas = useMemo(
    () => Array.from({ length: cantidad }, (_, i) => ({
      id: i,
      izq: (i * 53 + 11) % 100,
      tam: 3 + ((i * 7) % 5),
      retraso: ((i * 0.37) % 4).toFixed(2),
      dx: ((i * 29) % 80) - 40,
      color: ['bg-ambar', 'bg-brasa', 'bg-acero'][i % 3],
    })),
    [cantidad],
  );
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {chispas.map((c) => (
        <span
          key={c.id}
          className={`absolute bottom-0 animate-chispa opacity-0 ${c.color}`}
          style={{ left: `${c.izq}%`, width: c.tam, height: c.tam, animationDelay: `${c.retraso}s`, '--dx': `${c.dx}px` }}
        />
      ))}
    </div>
  );
}
