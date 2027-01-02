import { useEffect } from 'react';

const ENFOCABLES = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

/** Atrapa el foco con Tab dentro del contenedor y lo devuelve a quien lo abrió al cerrar. */
export function useTrampaFoco(ref) {
  useEffect(() => {
    const previo = document.activeElement;
    const caja = ref.current;
    if (!caja) return undefined;
    if (!caja.contains(document.activeElement)) caja.querySelector(ENFOCABLES)?.focus({ preventScroll: true });
    const alTeclear = (e) => {
      if (e.key !== 'Tab') return;
      const lista = [...caja.querySelectorAll(ENFOCABLES)];
      if (!lista.length) return;
      const [primero, ultimo] = [lista[0], lista[lista.length - 1]];
      if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
    };
    caja.addEventListener('keydown', alTeclear);
    return () => { caja.removeEventListener('keydown', alTeclear); previo?.focus?.({ preventScroll: true }); };
  }, [ref]);
}
