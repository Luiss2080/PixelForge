import { useCallback, useEffect, useRef, useState } from 'react';
import { FAQ, SALUDO, SIN_RESPUESTA, buscarFaq } from '../../datos/faq';

const RETRASO = 650;

const CLAVE = 'pf.chat';
const INICIO = [{ id: 0, de: 'bot', t: SALUDO }];

/** La conversación se recuerda mientras dure la sesión del navegador. */
function recordado() {
  try {
    const guardado = JSON.parse(window.sessionStorage.getItem(CLAVE));
    return Array.isArray(guardado) && guardado.length ? guardado : INICIO;
  } catch { return INICIO; }
}

/** Conversación del asistente: mensajes, indicador de escritura y «siguiente pregunta». */
export function useChat() {
  const [mensajes, setMensajes] = useState(recordado);
  const [escribiendo, setEscribiendo] = useState(false);
  const [actual, setActual] = useState(null);
  const temporizador = useRef(null);
  const contador = useRef(Math.max(...mensajes.map((m) => m.id)) + 1);

  useEffect(() => { try { window.sessionStorage.setItem(CLAVE, JSON.stringify(mensajes)); } catch { /* sin almacenamiento */ } }, [mensajes]);

  useEffect(() => () => clearTimeout(temporizador.current), []);

  const responder = useCallback((pregunta, faq) => {
    clearTimeout(temporizador.current);
    setMensajes((m) => [...m, { id: contador.current++, de: 'yo', t: pregunta }]);
    setEscribiendo(true);
    temporizador.current = setTimeout(() => {
      setMensajes((m) => [...m, { id: contador.current++, de: 'bot', t: faq ? faq.respuesta : SIN_RESPUESTA }]);
      setActual(faq ? faq.id : null);
      setEscribiendo(false);
    }, RETRASO);
  }, []);

  const preguntar = useCallback((faq) => responder(faq.pregunta, faq), [responder]);
  const escribir = useCallback((texto) => { const t = texto.trim(); if (t) responder(t, buscarFaq(t)); }, [responder]);
  const siguiente = useCallback(() => {
    const i = FAQ.findIndex((f) => f.id === actual);
    preguntar(FAQ[(i + 1) % FAQ.length]);
  }, [actual, preguntar]);

  const reiniciar = useCallback(() => { clearTimeout(temporizador.current); setEscribiendo(false); setActual(null); setMensajes(INICIO); }, []);

  return { mensajes, escribiendo, actual, preguntar, escribir, siguiente, reiniciar };
}
