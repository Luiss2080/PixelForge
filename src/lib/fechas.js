// Hora local de Bolivia (UTC-4, sin horario de verano).
const ZONA = 'America/La_Paz';

const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

function partes(fecha) {
  const f = new Intl.DateTimeFormat('en-GB', {
    timeZone: ZONA, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(fecha);
  return Object.fromEntries(f.map((p) => [p.type, p.value]));
}

/** «30 dic 2026» */
export function formatearFecha(iso) {
  const p = partes(new Date(iso));
  return `${Number(p.day)} ${MESES[Number(p.month) - 1]} ${p.year}`;
}

/** «30 dic 2026, 14:20» */
export function formatearFechaHora(iso) {
  const p = partes(new Date(iso));
  return `${formatearFecha(iso)}, ${p.hour}:${p.minute}`;
}

/** Texto relativo: «hace 3 h», «ayer», «hace 5 días». */
export function hace(iso, ahora = new Date()) {
  const min = Math.max(0, Math.round((ahora - new Date(iso)) / 60000));
  if (min < 1) return 'ahora mismo';
  if (min < 60) return `hace ${min} min`;
  const h = Math.round(min / 60);
  if (h < 24) return `hace ${h} h`;
  const d = Math.round(h / 24);
  return d === 1 ? 'ayer' : `hace ${d} días`;
}

/** Marca de tiempo actual con el desfase de Bolivia. */
export function ahoraIso() {
  return new Date().toISOString();
}

/** Formato de monto: «Bs 1.250», con espacio duro para no partirse. */
export function formatearBs(valor) {
  return `Bs\u00A0${new Intl.NumberFormat('es-BO').format(valor)}`;
}

/** Peso legible: 840 KB, 2,4 MB. */
export function formatearPeso(kb) {
  return kb >= 1024 ? `${(kb / 1024).toFixed(1).replace('.', ',')}\u00A0MB` : `${kb}\u00A0KB`;
}
