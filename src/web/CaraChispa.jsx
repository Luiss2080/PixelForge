import { useEffect, useRef } from 'react';

/** Las pupilas siguen al cursor; con movimiento reducido quedan quietas. */
function useMirada(ref, activa) {
  useEffect(() => {
    if (!activa || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const mover = (e) => {
      const caja = ref.current?.getBoundingClientRect();
      if (!caja) return;
      const dx = e.clientX - (caja.left + caja.width / 2);
      const dy = e.clientY - (caja.top + caja.height / 2);
      const largo = Math.hypot(dx, dy) || 1;
      const alcance = Math.min(1, largo / 120) * 1.6;
      ref.current.querySelector('[data-pupilas]')?.setAttribute('transform', `translate(${(dx / largo) * alcance} ${(dy / largo) * alcance})`);
    };
    window.addEventListener('pointermove', mover, { passive: true });
    return () => window.removeEventListener('pointermove', mover);
  }, [ref, activa]);
}

/** Chispa, la mascota: una brasa con ojos. Con `mira` sigue el cursor. */
export function CaraChispa({ className = 'size-10', mira = false }) {
  const ref = useRef(null);
  useMirada(ref, mira);
  return (
    <svg ref={ref} viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M24 3c3 8 12 12 12 24a12 12 0 0 1-24 0c0-6 3-9 5-12 1 3 2 4 4 5-1-6 0-12 3-17Z" fill="#ff5a1f" />
      <path d="M24 17c2 5 7 8 7 14a7 7 0 0 1-14 0c0-4 3-6 4-9 1 2 2 3 3 3Z" fill="#ffb020" />
      <circle cx="20.5" cy="31" r="3.2" fill="#fff6ea" /><circle cx="27.5" cy="31" r="3.2" fill="#fff6ea" />
      <g data-pupilas><circle cx="20.5" cy="31" r="1.7" fill="#16110d" /><circle cx="27.5" cy="31" r="1.7" fill="#16110d" /></g>
      <path d="M21 36.5c1.5 1.5 4.5 1.5 6 0" stroke="#16110d" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export default CaraChispa;
