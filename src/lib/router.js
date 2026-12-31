import { useCallback, useEffect, useState } from 'react';

/** Lee la ruta desde el hash: «#/panel/proyectos» → «/panel/proyectos». */
export function leerRuta() {
  const hash = window.location.hash.replace(/^#/, '');
  return hash.startsWith('/') ? hash : '/';
}

/** Router mínimo por hash: sin servidor, funciona igual al abrir el archivo estático. */
export function useRuta() {
  const [ruta, setRuta] = useState(leerRuta);
  useEffect(() => {
    const alCambiar = () => setRuta(leerRuta());
    window.addEventListener('hashchange', alCambiar);
    return () => window.removeEventListener('hashchange', alCambiar);
  }, []);
  const ir = useCallback((destino) => {
    window.location.hash = destino;
    window.scrollTo?.(0, 0);
  }, []);
  return { ruta, ir };
}

/** Desplaza a una sección de la web pública (los hash están ocupados por el router). */
export function irASeccion(id, ruta, ir) {
  const saltar = () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (ruta !== '/') { ir('/'); setTimeout(saltar, 80); } else saltar();
}

/** Separa «/editor?receta=pl-01» en ruta y parámetros. */
export function partirRuta(ruta) {
  const [camino, consulta = ''] = ruta.split('?');
  return { camino, params: new URLSearchParams(consulta) };
}
