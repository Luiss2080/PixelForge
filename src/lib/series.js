const DIA = 86400000;

/** Cuántos elementos caen en cada uno de los últimos `dias` días, contados desde el más reciente. */
export function serieDiaria(items, campo, dias = 7) {
  const tiempos = items.map((x) => new Date(x[campo]).getTime()).filter(Number.isFinite);
  const serie = Array(dias).fill(0);
  if (!tiempos.length) return serie;
  const fin = Math.max(...tiempos);
  for (const t of tiempos) {
    const atras = Math.floor((fin - t) / DIA);
    if (atras < dias) serie[dias - 1 - atras] += 1;
  }
  return serie;
}

export const porcentaje = (parte, total) => (total ? Math.round((parte / total) * 100) : 0);
