import { useCallback, useEffect, useRef, useState } from 'react';
import { AJUSTES_BASE } from '../filters';

export const ESTADO_INICIAL = { ajustes: { ...AJUSTES_BASE }, filtro: 'ninguno', rotacion: 0 };
const LIMITE = 30;

/** Estado del editor con historial no destructivo: se guardan los ajustes, no los píxeles. */
export function useEditor() {
  const [estado, setEstado] = useState(ESTADO_INICIAL);
  const [pasado, setPasado] = useState([]);
  const [futuro, setFuturo] = useState([]);
  const base = useRef(null);
  const actual = useRef(estado);
  useEffect(() => { actual.current = estado; }, [estado]);

  const cambiar = useCallback((parcial) => {
    if (!base.current) base.current = actual.current;
    setEstado((e) => ({ ...e, ...parcial, ajustes: { ...e.ajustes, ...parcial.ajustes } }));
  }, []);

  const confirmar = useCallback(() => {
    const b = base.current;
    if (!b) return;
    base.current = null;
    setPasado((p) => [...p.slice(-(LIMITE - 1)), b]);
    setFuturo([]);
  }, []);

  /** Cambio puntual (botón, receta): se registra de una vez. */
  const aplicar = useCallback((parcial) => { cambiar(parcial); confirmar(); }, [cambiar, confirmar]);

  const deshacer = useCallback(() => {
    confirmar();
    setPasado((p) => {
      if (!p.length) return p;
      setFuturo((f) => [actual.current, ...f]);
      setEstado(p[p.length - 1]);
      return p.slice(0, -1);
    });
  }, [confirmar]);

  const rehacer = useCallback(() => {
    setFuturo((f) => {
      if (!f.length) return f;
      setPasado((p) => [...p, actual.current]);
      setEstado(f[0]);
      return f.slice(1);
    });
  }, []);

  const reiniciar = useCallback(() => {
    base.current = null;
    setPasado([]); setFuturo([]); setEstado(ESTADO_INICIAL);
  }, []);

  useEffect(() => {
    const alTeclear = (e) => {
      if (!(e.ctrlKey || e.metaKey) || ['INPUT', 'TEXTAREA'].includes(e.target.tagName) && e.target.type !== 'range') return;
      const k = e.key.toLowerCase();
      if (k === 'z' && !e.shiftKey) { e.preventDefault(); deshacer(); }
      if (k === 'y' || (k === 'z' && e.shiftKey)) { e.preventDefault(); rehacer(); }
    };
    window.addEventListener('keydown', alTeclear);
    return () => window.removeEventListener('keydown', alTeclear);
  }, [deshacer, rehacer]);

  return { estado, cambiar, confirmar, aplicar, deshacer, rehacer, reiniciar, puedeDeshacer: pasado.length > 0, puedeRehacer: futuro.length > 0, pasos: pasado.length };
}
