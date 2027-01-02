import Chispas from './Chispas';

const AMBAR = 'rgb(255 176 32 / .16)';
const ACERO = 'rgb(58 160 255 / .18)';

/** Bloques de píxeles en una esquina, como metal recién cortado. */
function Bloques({ className, colores = ['#ffb020', '#ff5a1f', '#3aa0ff'] }) {
  const celdas = [[0, 0], [1, 0], [3, 0], [0, 1], [2, 1], [1, 2], [0, 3], [4, 0], [2, 3]];
  return (
    <svg viewBox="0 0 100 80" className={`absolute w-40 sm:w-60 ${className}`}>
      {celdas.map(([x, y], i) => <rect key={`${x}${y}`} x={x * 20 + 2} y={y * 20 + 2} width="16" height="16" rx="3" fill={colores[i % 3]} className="animate-latir" style={{ animationDelay: `${i * 0.23}s` }} />)}
    </svg>
  );
}

const VARIANTES = {
  fragua: { base: `radial-gradient(50rem 28rem at 8% 0%, rgb(255 90 31 / .28), transparent), radial-gradient(44rem 26rem at 100% 100%, ${ACERO}, transparent)`, trama: 'trama-pixeles', chispas: 10 },
  acero: { base: `radial-gradient(48rem 30rem at 100% 0%, rgb(58 160 255 / .26), transparent), radial-gradient(40rem 24rem at 0% 100%, ${AMBAR}, transparent)`, trama: 'trama-pixeles', chispas: 6 },
  clara: { base: `radial-gradient(44rem 24rem at 0% 0%, ${AMBAR}, transparent), radial-gradient(44rem 26rem at 100% 60%, ${ACERO}, transparent)`, trama: 'trama-clara', chispas: 0 },
  arena: { base: `repeating-linear-gradient(135deg, transparent 0 26px, rgb(226 74 18 / .05) 26px 29px), radial-gradient(36rem 22rem at 100% 0%, ${ACERO}, transparent)`, trama: '', chispas: 0 },
};

/** Fondo creativo de sección. Va dentro de una sección con `relative isolate overflow-hidden`. */
export default function Fondo({ tipo = 'fragua' }) {
  const v = VARIANTES[tipo];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0" style={{ backgroundImage: v.base }} />
      {v.trama && <div className={`absolute inset-0 ${v.trama}`} />}
      <Bloques className="-left-6 -top-4 opacity-30" />
      <Bloques className="-bottom-4 -right-6 rotate-180 opacity-30" />
      {v.chispas > 0 && <Chispas cantidad={v.chispas} />}
    </div>
  );
}
