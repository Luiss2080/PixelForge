import { useEffect, useRef, useState } from 'react';
import { X, Send, Images, Wand2, Gem, MessageCircle, ArrowRight } from 'lucide-react';
import RedIcono from '../components/RedIcono';
import { useCapa } from '../lib/capas';
import { useTrampaFoco } from '../lib/foco';
import { whatsappUrl, WHATSAPP_NUMERO } from '../lib/redes';

// Cada consulta deja un borrador que se puede editar antes de enviarlo.
const CONSULTAS = [
  [Images, 'Retocar mi catálogo', 'Hola PixelForge, quiero retocar las fotos de mi catálogo. Son aproximadamente '],
  [Wand2, 'Una receta a medida', 'Hola PixelForge, necesito una receta de forja para mis fotos de '],
  [Gem, 'Plan Taller o Estudio', 'Hola PixelForge, quiero saber del plan Taller.'],
  [MessageCircle, 'Otra consulta', 'Hola PixelForge, les cuento: '],
];

function Ventana({ mensaje, setMensaje, onClose }) {
  const [escribiendo, setEscribiendo] = useState(true);
  const caja = useRef(null);
  useCapa(onClose);
  useTrampaFoco(caja);
  useEffect(() => { const t = setTimeout(() => setEscribiendo(false), 900); return () => clearTimeout(t); }, []);
  useEffect(() => {
    const fuera = (e) => !caja.current?.contains(e.target) && onClose();
    document.addEventListener('pointerdown', fuera);
    return () => document.removeEventListener('pointerdown', fuera);
  }, [onClose]);
  const listo = Boolean(mensaje.trim());
  const enviar = (e) => {
    e.preventDefault();
    if (!listo) return;
    window.open(whatsappUrl(mensaje.trim()), '_blank', 'noopener,noreferrer');
    setMensaje('');
    onClose();
  };

  return (
    <section ref={caja} role="dialog" aria-label="Escribir a PixelForge por WhatsApp" className="fixed bottom-3 right-3 z-[80] flex max-h-[calc(100vh-1.5rem)] w-[min(23rem,calc(100vw-1.5rem))] animate-subir flex-col overflow-hidden rounded-3xl border border-[#25d366]/50 bg-carbon text-hueso shadow-2xl shadow-black/70">
      <header className="flex items-center gap-3 bg-gradient-to-r from-[#0f5c33] to-carbon p-3">
        <span className="grid size-11 place-items-center rounded-full bg-[#128c4a]"><RedIcono id="whatsapp" className="size-6" /></span>
        <div className="min-w-0 flex-1"><p className="font-display font-extrabold">PixelForge</p><p className="text-xs text-emerald-300">{escribiendo ? 'escribiendo…' : 'WhatsApp · +591 70000000 (de ejemplo)'}</p></div>
        <button type="button" onClick={onClose} aria-label="Cerrar WhatsApp" className="grid size-9 place-items-center rounded-full bg-hueso/10 transition hover:rotate-90"><X className="size-4" /></button>
      </header>
      <div className="trama-pixeles grid min-h-0 gap-2 overflow-y-auto p-3">
        {escribiendo ? (
          <p role="status" aria-label="Escribiendo" className="flex w-fit gap-1 rounded-2xl bg-hueso/10 px-4 py-3">{[0, 1, 2].map((i) => <span key={i} className="size-2 animate-latir rounded-full bg-emerald-400" style={{ animationDelay: `${i * 0.2}s` }} />)}</p>
        ) : (<>
          <p className="max-w-[90%] rounded-2xl rounded-bl-md bg-hueso/10 px-3.5 py-2.5 text-sm">¡Hola! ¿Sobre qué quieres consultar?</p>
          {CONSULTAS.map(([Icono, texto, borrador], i) => (
            <button key={texto} type="button" aria-pressed={mensaje === borrador} onClick={() => setMensaje(borrador)} style={{ animationDelay: `${i * 70}ms` }} className={`group flex animate-subir items-center gap-3 rounded-2xl border p-2 text-left text-sm font-bold transition ${mensaje === borrador ? 'border-[#25d366] bg-[#25d366]/15' : 'border-hueso/10 bg-ceniza hover:border-[#25d366]/60'}`}>
              <span className="grid size-9 place-items-center rounded-xl bg-[#25d366]/15 text-emerald-300"><Icono className="size-4" aria-hidden="true" /></span><span className="flex-1">{texto}</span><ArrowRight className="size-4 text-tiza transition group-hover:translate-x-1" aria-hidden="true" />
            </button>
          ))}
          {listo && <p className="ml-auto max-w-[88%] break-words rounded-2xl rounded-br-md bg-[#128c4a] px-3.5 py-2 text-sm font-semibold text-white">{mensaje}<span className="mt-1 block text-right text-[10px] font-bold opacity-80">Así llega a WhatsApp</span></p>}
        </>)}
      </div>
      <form onSubmit={enviar} className="flex gap-2 border-t border-hueso/10 p-3">
        <input value={mensaje} onChange={(e) => setMensaje(e.target.value)} aria-label="Tu mensaje de WhatsApp" placeholder="Escribe tu mensaje…" maxLength={300} className="min-w-0 flex-1 rounded-full border border-hueso/20 bg-hueso/5 px-4 text-base focus:border-[#25d366] focus:outline-none sm:text-sm" />
        <button type="submit" disabled={!listo} aria-label="Abrir WhatsApp con este mensaje" className="grid size-11 shrink-0 place-items-center rounded-full bg-[#128c4a] text-white disabled:opacity-40"><Send className="size-4" /></button>
      </form>
    </section>
  );
}

/** Botón flotante de WhatsApp con ventana de consultas. Sin número configurado, no aparece. */
export default function WidgetWhatsApp({ oculto }) {
  const [abierto, setAbierto] = useState(false);
  const [mensaje, setMensaje] = useState('');
  if (!WHATSAPP_NUMERO) return null;
  if (abierto) return <div className="flotante"><Ventana mensaje={mensaje} setMensaje={setMensaje} onClose={() => setAbierto(false)} /></div>;
  return (
    <button type="button" onClick={() => setAbierto(true)} aria-label="Escribir por WhatsApp" className={`flotante group fixed bottom-4 right-4 z-[60] grid size-16 place-items-center rounded-full bg-[#128c4a] text-white shadow-xl ring-2 ring-white/70 transition hover:scale-105 ${oculto ? 'max-sm:hidden' : ''}`}>
      <span className="absolute inset-0 animate-latir rounded-full bg-[#25d366]/50" aria-hidden="true" />
      <RedIcono id="whatsapp" className="relative size-8 transition group-hover:rotate-12" />
      <span aria-hidden="true" className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-carbon px-4 py-2 text-xs font-bold opacity-0 transition group-hover:opacity-100 sm:block">Escríbenos por WhatsApp</span>
    </button>
  );
}
