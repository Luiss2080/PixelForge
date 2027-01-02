import { useEffect, useRef, useState } from 'react';
import { X, RotateCcw, MessagesSquare, Wand2 } from 'lucide-react';
import Guia from './Guia';
import { useTrampaFoco } from '../../lib/foco';
import { CaraChispa } from '../CaraChispa';
import FaqLista from './FaqLista';
import Conversacion from './Conversacion';
import EntradaChat from './EntradaChat';
import { useCapa } from '../../lib/capas';
import { useChat } from './useChat';
import { atendiendoAhora } from '../../lib/fechas';

/** Ventana del asistente: dos columnas en escritorio, pantalla completa en celular. Escape la cierra. */
export default function ChatVentana({ onClose }) {
  const chat = useChat();
  const [tema, setTema] = useState('preguntas');
  const caja = useRef(null);
  useTrampaFoco(caja);
  useCapa(onClose);
  const enLinea = atendiendoAhora();
  useEffect(() => { if (window.innerWidth < 640) { document.body.style.overflow = 'hidden'; return () => { document.body.style.overflow = ''; }; } return undefined; }, []);
  return (
    <section ref={caja} role="dialog" aria-label="Chat con Chispa" className="fixed inset-0 z-[70] flex animate-subir flex-col overflow-hidden bg-carbon text-hueso sm:inset-auto sm:bottom-24 sm:left-4 sm:h-[min(36rem,calc(100vh-7rem))] sm:w-[min(58rem,calc(100vw-2rem))] sm:rounded-3xl sm:border sm:border-brasa/40 sm:shadow-2xl sm:shadow-black/70">
      <header className="flex shrink-0 items-center gap-3 border-b-2 border-brasa bg-ceniza px-4 py-3">
        <span className="relative grid size-12 place-items-center rounded-full bg-carbon ring-2 ring-brasa"><CaraChispa className="size-9" mira /><span className={`absolute -right-0.5 bottom-0 size-3.5 rounded-full border-2 border-ceniza ${enLinea ? 'bg-emerald-400' : 'bg-tiza'}`} aria-hidden="true" /></span>
        <div className="min-w-0 flex-1"><p className="font-display text-lg font-extrabold leading-tight">Chispa</p><p className="text-xs text-tiza">Asistente de PixelForge · {enLinea ? 'en línea' : 'respondo igual, una persona te escribe en horario'}</p></div>
        <button type="button" onClick={chat.reiniciar} aria-label="Reiniciar la conversación" title="Reiniciar" className="grid size-11 place-items-center rounded-full bg-hueso/10 transition hover:bg-brasa"><RotateCcw className="size-5" /></button>
        <button type="button" onClick={onClose} aria-label="Cerrar el chat" className="grid size-11 place-items-center rounded-full bg-hueso/10 transition hover:bg-brasa"><X className="size-5" /></button>
      </header>
      <div role="tablist" aria-label="Temas del chat" className="flex shrink-0 justify-center gap-2 border-b border-hueso/10 bg-ceniza/70 p-2">
        {[['preguntas', 'Preguntas', MessagesSquare], ['guia', 'Arma tu receta', Wand2]].map(([id, texto, Icono]) => (
          <button key={id} type="button" role="tab" aria-selected={tema === id} onClick={() => setTema(id)} className={`inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-bold ${tema === id ? 'fondo-brasa text-white' : 'bg-hueso/10 hover:bg-hueso/20'}`}><Icono className="size-4" aria-hidden="true" />{texto}</button>
        ))}
      </div>
      <div className="trama-pixeles grid min-h-0 flex-1 grid-cols-1 grid-rows-1 overflow-hidden sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <aside className="hidden min-h-0 overflow-y-auto border-r border-hueso/10 bg-ceniza/60 sm:block"><p className="px-4 pt-4 text-xs font-extrabold uppercase tracking-[0.16em] text-ambar">Preguntas frecuentes</p><FaqLista actual={chat.actual} onElegir={chat.preguntar} /></aside>
        <div className="flex min-h-0 min-w-0 flex-col bg-carbon/70">
          {tema === 'guia' ? <Guia /> : (<>
          <div className="min-w-0 pt-3 sm:hidden"><FaqLista horizontal actual={chat.actual} onElegir={chat.preguntar} /></div>
          <Conversacion mensajes={chat.mensajes} escribiendo={chat.escribiendo} onSiguiente={chat.siguiente} />
          <EntradaChat onEnviar={chat.escribir} deshabilitado={chat.escribiendo} />
          </>)}
        </div>
      </div>
    </section>
  );
}
