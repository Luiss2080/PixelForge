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
