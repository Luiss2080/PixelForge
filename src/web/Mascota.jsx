import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import RedIcono from '../components/RedIcono';
import { whatsappUrl } from '../lib/redes';
import { responder, SUGERENCIAS } from './respuestasChat';

/** Chispa, la mascota: una brasa con ojos. */
export function CaraChispa({ className = 'size-10' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M24 3c3 8 12 12 12 24a12 12 0 0 1-24 0c0-6 3-9 5-12 1 3 2 4 4 5-1-6 0-12 3-17Z" fill="#ff5a1f" />
      <path d="M24 17c2 5 7 8 7 14a7 7 0 0 1-14 0c0-4 3-6 4-9 1 2 2 3 3 3Z" fill="#ffb020" />
      <circle cx="20.5" cy="31" r="2" fill="#16110d" /><circle cx="27.5" cy="31" r="2" fill="#16110d" />
      <path d="M21 36c1.5 1.5 4.5 1.5 6 0" stroke="#16110d" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export default function Mascota() {
  const [abierto, setAbierto] = useState(false);
  const [texto, setTexto] = useState('');
  const [mensajes, setMensajes] = useState([{ de: 'bot', t: '¡Hola! Soy Chispa. ¿En qué te ayudo con PixelForge?' }]);
  const fin = useRef(null);

  useEffect(() => { fin.current?.scrollIntoView?.({ block: 'end' }); }, [mensajes, abierto]);

  const enviar = (t) => {
    const limpio = t.trim();
    if (!limpio) return;
    setMensajes((m) => [...m, { de: 'yo', t: limpio }, { de: 'bot', t: responder(limpio) }]);
    setTexto('');
  };

  return (
    <>
      <div className="fixed bottom-4 left-4 z-[60]">
        {abierto && (
          <section role="dialog" aria-label="Chat con Chispa" className="mb-3 flex h-[min(30rem,70vh)] w-[min(22rem,calc(100vw-2rem))] animate-subir flex-col overflow-hidden rounded-3xl bg-hueso text-carbon shadow-2xl ring-1 ring-carbon/10">
            <header className="flex items-center gap-3 fondo-brasa px-4 py-3 text-white">
              <span className="grid size-10 place-items-center rounded-full bg-carbon"><CaraChispa /></span>
              <div className="flex-1"><p className="font-extrabold leading-tight">Chispa</p><p className="text-xs">Asistente de PixelForge · en línea</p></div>
              <button type="button" onClick={() => setAbierto(false)} aria-label="Cerrar el chat" className="grid size-9 place-items-center rounded-full hover:bg-white/20"><X className="size-5" /></button>
            </header>
            <ul className="flex-1 space-y-2 overflow-y-auto p-4" aria-live="polite">
              {mensajes.map((m, i) => (
                <li key={i} className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-sm ${m.de === 'yo' ? 'ml-auto bg-carbon text-hueso' : 'bg-white shadow-sm'}`}>{m.t}</li>
              ))}
              <li ref={fin} aria-hidden="true" />
            </ul>
            <div className="flex flex-wrap gap-1.5 px-4 pb-2">
              {SUGERENCIAS.map((s) => (
                s.startsWith('Hablar')
                  ? <a key={s} href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#128c4a] px-3 py-1.5 text-xs font-bold text-white">{s}</a>
                  : <button key={s} type="button" onClick={() => enviar(s)} className="rounded-full border border-brasa/50 px-3 py-1.5 text-xs font-bold text-ascua hover:bg-brasa hover:text-white">{s}</button>
              ))}
            </div>
            <form className="flex gap-2 border-t border-carbon/10 p-3" onSubmit={(e) => { e.preventDefault(); enviar(texto); }}>
              <input value={texto} onChange={(e) => setTexto(e.target.value)} aria-label="Tu mensaje" placeholder="Escribe tu pregunta…" className="min-w-0 flex-1 rounded-full border border-carbon/20 bg-white px-4 py-2 text-sm" />
              <button type="submit" aria-label="Enviar" className="grid size-10 place-items-center rounded-full fondo-brasa text-white"><Send className="size-4" /></button>
            </form>
          </section>
        )}
        <button type="button" onClick={() => setAbierto(!abierto)} aria-expanded={abierto} aria-label={abierto ? 'Cerrar el chat' : 'Abrir el chat con Chispa'} className="group relative grid size-16 place-items-center rounded-full bg-carbon shadow-xl ring-2 ring-brasa transition hover:scale-105">
          <span className="animate-flotar"><CaraChispa className="size-11" /></span>
          {!abierto && <MessageCircle className="absolute -right-1 -top-1 size-6 rounded-full bg-ambar p-1 text-carbon" aria-hidden="true" />}
        </button>
      </div>
      <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp" className="fixed bottom-4 right-4 z-[60] grid size-16 place-items-center rounded-full bg-[#128c4a] text-white shadow-xl ring-2 ring-white/70 transition hover:scale-105">
        <span className="absolute inset-0 animate-latir rounded-full bg-[#25d366]/50" aria-hidden="true" />
        <RedIcono id="whatsapp" className="relative size-8" />
      </a>
    </>
  );
}
