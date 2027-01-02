import { useEffect, useRef, useState } from 'react';

const sinMovimiento = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * Entrada escalonada al llegar a la vista. Nunca deja nada invisible: sin
 * IntersectionObserver, con movimiento reducido o pasados 2,5 s, se muestra igual.
 */
export default function Aparece({ como: Etiqueta = 'div', retraso = 0, className = '', children, ...props }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === 'undefined' || Boolean(sinMovimiento()));

  useEffect(() => {
    if (visible || !ref.current) return undefined;
    const mostrar = () => setVisible(true);
    const observador = new IntersectionObserver((entradas) => entradas.some((e) => e.isIntersecting) && mostrar(), { rootMargin: '0px 0px -8% 0px' });
    observador.observe(ref.current);
    const respaldo = setTimeout(mostrar, 2500);
    return () => { observador.disconnect(); clearTimeout(respaldo); };
  }, [visible]);

  return (
    <Etiqueta ref={ref} className={`transition-[opacity,translate] duration-700 ease-out ${visible ? 'translate-y-0 opacity-100' : 'translate-y-7 opacity-0'} ${className}`} style={{ transitionDelay: `${retraso}ms` }} {...props}>
      {children}
    </Etiqueta>
  );
}
