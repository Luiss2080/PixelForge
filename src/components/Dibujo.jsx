/**
 * Ilustraciones animadas por módulo, hechas de piezas: fotos, recetas, reloj,
 * engranajes, cinta de lote y marcos de formato. Los tres colores van a partes iguales.
 */
const A = '#ffb020';
const B = '#ff5a1f';
const C = '#3aa0ff';

const foto = (x, y, giro, color) => (
  <g transform={`rotate(${giro} ${x + 30} ${y + 24})`}>
    <rect x={x} y={y} width="60" height="48" rx="7" fill="#fff6ea" />
    <rect x={x + 5} y={y + 5} width="50" height="30" rx="3" fill={color} />
    <path d={`M${x + 5} ${y + 35}l16-16 11 10 9-7 14 13z`} fill="#241b15" opacity=".55" />
    <circle cx={x + 43} cy={y + 13} r="4" fill="#fff6ea" />
  </g>
);

const DIBUJOS = {
  proyectos: () => (<>
    <g className="animate-flotar">{foto(18, 30, -11, C)}</g>
    <g className="animate-flotar" style={{ animationDelay: '-1.6s' }}>{foto(82, 20, 8, B)}</g>
    <g className="animate-flotar" style={{ animationDelay: '-3s' }}>{foto(48, 56, -2, A)}</g>
  </>),
  recetas: () => (<>
    <rect x="34" y="14" width="92" height="96" rx="12" fill="#fff6ea" />
    {[[36, B, 58], [60, A, 34], [84, C, 78]].map(([y, color, x], i) => (
      <g key={y}>
        <rect x="46" y={y} width="68" height="6" rx="3" fill="#3a2d24" opacity=".18" />
        <circle cx={x + 14} cy={y + 3} r="8" fill={color} className="animate-latir" style={{ animationDelay: `${i * 0.5}s` }} />
      </g>
    ))}
  </>),
  historial: () => (<>
    <circle cx="80" cy="62" r="46" fill="#fff6ea" />
    <circle cx="80" cy="62" r="46" fill="none" stroke={B} strokeWidth="7" strokeDasharray="12 9" className="animate-girar" style={{ transformOrigin: '80px 62px' }} />
    <g className="animate-girar" style={{ transformOrigin: '80px 62px', animationDuration: '8s' }}><rect x="77" y="28" width="6" height="36" rx="3" fill={C} /></g>
    <rect x="80" y="59" width="24" height="6" rx="3" fill="#241b15" />
    <circle cx="80" cy="62" r="6" fill={A} />
  </>),
  ajustes: () => (<>
    {[[60, 58, 30, B, '12s'], [112, 40, 19, C, '8s'], [110, 90, 22, A, '10s']].map(([x, y, r, color, t]) => (
      <g key={color} className="animate-girar" style={{ transformOrigin: `${x}px ${y}px`, animationDuration: t }}>
        <circle cx={x} cy={y} r={r} fill="none" stroke={color} strokeWidth="9" strokeDasharray="9 6" />
        <circle cx={x} cy={y} r={r - 7} fill={color} />
        <circle cx={x} cy={y} r={(r - 7) / 3} fill="#241b15" />
      </g>
    ))}
  </>),
  lote: () => (<>
    <rect x="8" y="92" width="144" height="16" rx="8" fill="#4a3b31" />
    {[20, 52, 84, 116, 140].map((x) => <circle key={x} cx={x} cy="100" r="5" fill={A} className="animate-latir" />)}
    <g className="animate-flotar">{foto(6, 40, 0, C)}</g>
    <g className="animate-flotar" style={{ animationDelay: '-1s' }}>{foto(54, 36, 0, A)}</g>
    <g className="animate-flotar" style={{ animationDelay: '-2s' }}>{foto(102, 40, 0, B)}</g>
  </>),
  formatos: () => (<>
    <rect x="14" y="30" width="62" height="62" rx="8" fill={B} className="animate-flotar" />
    <rect x="86" y="10" width="46" height="82" rx="8" fill={C} className="animate-flotar" style={{ animationDelay: '-1.7s' }} />
    <rect x="34" y="98" width="98" height="24" rx="7" fill={A} className="animate-flotar" style={{ animationDelay: '-3s' }} />
    <path d="M32 74l10-18 9 11 6-7 9 14z" fill="#fff6ea" />
    <circle cx="109" cy="38" r="9" fill="#fff6ea" />
  </>),
};

export default function Dibujo({ nombre, className = 'w-40' }) {
  const Piezas = DIBUJOS[nombre] ?? DIBUJOS.proyectos;
  return <svg viewBox="0 0 160 124" className={`overflow-visible ${className}`} aria-hidden="true"><Piezas /></svg>;
}
