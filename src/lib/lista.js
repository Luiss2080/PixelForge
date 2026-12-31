const normalizar = (t) => String(t ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/**
 * Aplica búsqueda, filtros, pestaña y orden sobre TODA la lista (no solo la página visible).
 * @param {object[]} items
 * @param {{busqueda?:string, buscar?:(x:object)=>string, filtros?:Record<string,string>, pestana?:{campo:string, valor:string}, orden?:(a:object,b:object)=>number}} o
 */
export function filtrarYOrdenar(items, { busqueda = '', buscar, filtros = {}, pestana, orden } = {}) {
  const q = normalizar(busqueda.trim());
  let lista = items.filter((x) => {
    if (q && buscar && !normalizar(buscar(x)).includes(q)) return false;
    return Object.entries(filtros).every(([campo, valor]) => !valor || String(x[campo]) === valor);
  });
  if (pestana?.valor && pestana.valor !== 'todos') lista = lista.filter((x) => String(x[pestana.campo]) === pestana.valor);
  return orden ? [...lista].sort(orden) : lista;
}

/** Cuenta cuántos elementos hay por valor de un campo (para el contador de cada pestaña). */
export function contarPor(items, campo) {
  return items.reduce((acc, x) => ({ ...acc, [x[campo]]: (acc[x[campo]] ?? 0) + 1 }), { todos: items.length });
}

export function paginar(lista, pagina, tamano) {
  const paginas = Math.max(1, Math.ceil(lista.length / tamano));
  const actual = Math.min(Math.max(1, pagina), paginas);
  return { filas: lista.slice((actual - 1) * tamano, actual * tamano), pagina: actual, paginas, desde: lista.length ? (actual - 1) * tamano + 1 : 0, hasta: Math.min(actual * tamano, lista.length) };
}

export const porTexto = (campo) => (a, b) => String(a[campo]).localeCompare(String(b[campo]), 'es');
export const porNumeroDesc = (campo) => (a, b) => b[campo] - a[campo];
export const porFechaDesc = (campo) => (a, b) => new Date(b[campo]) - new Date(a[campo]);
