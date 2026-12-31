import { useEffect, useRef } from 'react';
import { ArrowRight, Hammer } from 'lucide-react';
import RedIcono from '../../components/RedIcono';
import { CaraChispa } from '../CaraChispa';
import { whatsappUrl } from '../../lib/redes';

function Escribiendo() {
  return (
    <li className="flex items-center gap-1 self-start rounded-2xl bg-hueso/10 px-4 py-3" role="status" aria-label="Chispa está escribiendo">
      {[0, 1, 2].map((i) => <span key={i} className="size-2 animate-latir rounded-full bg-ambar" style={{ animationDelay: `${i * 0.2}s` }} />)}
    </li>
  );
}

/** Hilo de mensajes y fila de acciones: siguiente pregunta, WhatsApp y llamado principal. */
export default function Conversacion({ mensajes, escribiendo, onSiguiente }) {
  const fin = useRef(null);
  useEffect(() => { fin.current?.scrollIntoView?.({ block: 'end' }); }, [mensajes, escribiendo]);
  return (
    <>
      <ul className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto p-4" aria-live="polite">
        {mensajes.map((m) => (
          <li key={m.id} className={`flex max-w-[88%] items-end gap-2 ${m.de === 'yo' ? 'self-end' : 'self-start'}`}>
            {m.de === 'bot' && <span className="grid size-8 shrink-0 place-items-center rounded-full bg-carbon ring-1 ring-brasa/60"><CaraChispa className="size-6" /></span>}
            <p className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${m.de === 'yo' ? 'bg-brasa font-semibold text-white' : 'bg-hueso/10 text-hueso'}`}>{m.t}</p>
          </li>
        ))}
        {escribiendo && <Escribiendo />}
        <li ref={fin} aria-hidden="true" />
      </ul>
      <div className="flex flex-wrap items-center justify-center gap-2 border-t border-hueso/10 px-3 py-3">
        <button type="button" onClick={onSiguiente} disabled={escribiendo} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-hueso/25 px-4 text-xs font-extrabold uppercase tracking-wide transition hover:border-ambar hover:text-ambar disabled:opacity-50">Siguiente pregunta<ArrowRight className="size-4" aria-hidden="true" /></button>
        <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp" className="grid size-11 place-items-center rounded-full border border-[#25d366]/60 bg-[#25d366]/15 text-[#25d366] transition hover:bg-[#25d366] hover:text-white"><RedIcono id="whatsapp" className="size-5" /></a>
        <a href="#/editor" className="inline-flex min-h-11 items-center gap-2 rounded-full fondo-brasa px-4 text-xs font-extrabold uppercase tracking-wide text-white transition hover:brightness-110"><Hammer className="size-4" aria-hidden="true" />Abrir el editor</a>
      </div>
    </>
  );
}
