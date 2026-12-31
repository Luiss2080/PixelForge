import { useCallback, useSyncExternalStore } from 'react';

// Almacén mínimo sobre localStorage: los datos viven solo en este navegador.
const PREFIJO = 'pf.';
const cache = new Map();
const oyentes = new Map();

function leer(clave, semilla) {
  if (cache.has(clave)) return cache.get(clave);
  let valor;
  try {
    const crudo = window.localStorage.getItem(PREFIJO + clave);
    valor = crudo ? JSON.parse(crudo) : null;
  } catch { valor = null; }
  if (!valor) {
    valor = typeof semilla === 'function' ? semilla() : semilla;
    try { window.localStorage.setItem(PREFIJO + clave, JSON.stringify(valor)); } catch { /* cuota llena */ }
  }
  cache.set(clave, valor);
  return valor;
}

export function escribir(clave, valor) {
  cache.set(clave, valor);
  try { window.localStorage.setItem(PREFIJO + clave, JSON.stringify(valor)); } catch { /* cuota llena */ }
  oyentes.get(clave)?.forEach((fn) => fn());
}

function suscribir(clave, fn) {
  if (!oyentes.has(clave)) oyentes.set(clave, new Set());
  oyentes.get(clave).add(fn);
  return () => oyentes.get(clave).delete(fn);
}

/** Valor persistente compartido entre componentes. */
export function useValor(clave, semilla) {
  const valor = useSyncExternalStore(
    useCallback((fn) => suscribir(clave, fn), [clave]),
    () => leer(clave, semilla),
  );
  return [valor, (nuevo) => escribir(clave, typeof nuevo === 'function' ? nuevo(leer(clave, semilla)) : nuevo)];
}

/** Colección con altas, cambios y bajas. */
export function useColeccion(clave, semilla) {
  const [items, fijar] = useValor(clave, semilla);
  const crear = (dato) => {
    const nuevo = { ...dato, id: dato.id ?? `${clave}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}` };
    fijar((lista) => [nuevo, ...lista]);
    return nuevo;
  };
  const actualizar = (id, cambios) => fijar((lista) => lista.map((x) => (x.id === id ? { ...x, ...cambios } : x)));
  const borrar = (id) => fijar((lista) => lista.filter((x) => x.id !== id));
  return { items, crear, actualizar, borrar };
}

/** Agrega una línea al historial desde cualquier parte, sin hook. */
export function agregarHistorial(semilla, entrada) {
  const lista = leer('historial', semilla);
  escribir('historial', [{ id: `historial-${Date.now().toString(36)}`, fecha: new Date().toISOString(), ...entrada }, ...lista]);
}

/** Solo para pruebas. */
export function _vaciarCache() { cache.clear(); oyentes.clear(); }

/** Lectura puntual (sin hook) de un valor persistente. */
export function leerValor(clave, semilla) { return leer(clave, semilla); }
