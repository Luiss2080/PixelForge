import { useEffect, useRef } from 'react';

// Pila de modales abiertos: Escape cierra solo el de encima.
const pila = [];
let escuchando = false;

function alTeclear(e) {
  if (e.key === 'Escape' && pila.length) {
    e.stopPropagation();
    pila[pila.length - 1].current?.();
  }
}

export function useCapa(onClose) {
  const ref = useRef(onClose);
  useEffect(() => { ref.current = onClose; });
  useEffect(() => {
    pila.push(ref);
    if (!escuchando) { window.addEventListener('keydown', alTeclear, true); escuchando = true; }
    return () => {
      pila.splice(pila.indexOf(ref), 1);
      if (!pila.length) { window.removeEventListener('keydown', alTeclear, true); escuchando = false; }
    };
  }, []);
}

