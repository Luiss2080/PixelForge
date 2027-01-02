/** Colada de metal fundido que une dos secciones. `color` es el de la sección de abajo. */
export default function Onda({ color = '#fff6ea', fondo = 'transparent' }) {
  const ola = 'M0 30c60-26 120 24 200 4s140-30 200-6 100 24 200 2 150-20 200 0v40H0z';
  return (
    <div aria-hidden="true" className="relative h-10 overflow-hidden sm:h-14" style={{ background: fondo }}>
      {[['#ffb020', '0.55', '11s', '-6px'], ['#ff5a1f', '0.75', '17s', '-2px'], [color, '1', '23s', '6px']].map(([relleno, opacidad, tiempo, y]) => (
        <svg key={tiempo} viewBox="0 0 1600 60" preserveAspectRatio="none" className="absolute bottom-0 h-full w-[200%] animate-fluir" style={{ animationDuration: tiempo, translate: `0 ${y}`, opacity: Number(opacidad) }}>
          <path d={ola} fill={relleno} />
          <path d={ola} fill={relleno} transform="translate(800 0)" />
        </svg>
      ))}
    </div>
  );
}
