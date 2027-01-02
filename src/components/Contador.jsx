import { useEffect, useState } from 'react';

const animable = () => typeof window.requestAnimationFrame === 'function'
  && typeof window.matchMedia === 'function'
  && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Número que cuenta hasta su valor. Los textos (o «41°», «16,7 MB») se muestran tal cual. */
export default function Contador({ valor, sufijo = '', duracion = 900 }) {
  const numero = typeof valor === 'number' ? valor : null;
  const [paso, setPaso] = useState(() => (numero !== null && animable() ? 0 : 1));

  useEffect(() => {
    if (numero === null || !animable()) { setPaso(1); return undefined; }
    let cuadro;
    const inicio = performance.now();
    const avanzar = (ahora) => {
      const t = Math.min(1, (ahora - inicio) / duracion);
      setPaso(1 - (1 - t) ** 3);
      if (t < 1) cuadro = requestAnimationFrame(avanzar);
    };
    cuadro = requestAnimationFrame(avanzar);
    const respaldo = setTimeout(() => setPaso(1), duracion + 1600);
    return () => { cancelAnimationFrame(cuadro); clearTimeout(respaldo); };
  }, [numero, duracion]);

  if (numero === null) return <>{valor}{sufijo}</>;
  return <>{Math.round(numero * paso).toLocaleString('es-BO')}{sufijo}</>;
}
