import { useEffect, useState } from 'react';

const animable = () => typeof window.requestAnimationFrame === 'function'
  && typeof window.matchMedia === 'function'
  && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Número que cuenta hasta su valor. Los textos (o «41°», «16,7 MB») se muestran tal cual. */
export default function Contador({ valor, sufijo = '', duracion = 900 }) {
  const numero = typeof valor === 'number' ? valor : null;
  const anima = numero !== null && animable();
  const [paso, setPaso] = useState(0);

  useEffect(() => {
    if (!anima) return undefined;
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
  }, [anima, numero, duracion]);

  if (numero === null) return <>{valor}{sufijo}</>;
  return <>{Math.round(numero * (anima ? paso : 1)).toLocaleString('es-BO')}{sufijo}</>;
}
