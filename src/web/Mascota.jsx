import { useState } from 'react';
import RedIcono from '../components/RedIcono';
import { CaraChispa } from './CaraChispa';
import ChatVentana from './chat/ChatVentana';
import { whatsappUrl } from '../lib/redes';

/** Botones flotantes: Chispa (chat) a la izquierda y WhatsApp a la derecha. */
export default function Mascota() {
  const [abierto, setAbierto] = useState(false);
  return (
    <>
      {abierto && <ChatVentana onClose={() => setAbierto(false)} />}
      <button type="button" onClick={() => setAbierto(!abierto)} aria-expanded={abierto} aria-label={abierto ? 'Cerrar el chat' : 'Abrir el chat con Chispa'}
        className={`fixed bottom-4 left-4 z-[75] grid size-16 place-items-center rounded-full bg-carbon shadow-xl shadow-black/50 ring-2 ring-brasa transition hover:scale-105 ${abierto ? 'max-sm:hidden' : ''}`}>
        {!abierto && <span className="absolute inset-0 animate-latir rounded-full ring-4 ring-brasa/40" aria-hidden="true" />}
        <span className="animate-flotar"><CaraChispa className="size-11" /></span>
        <span className="absolute bottom-0.5 right-0.5 size-4 rounded-full border-2 border-carbon bg-emerald-400" aria-label="En línea" role="img" />
      </button>
      <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp" className={`fixed bottom-4 right-4 z-[60] grid size-16 place-items-center rounded-full bg-[#128c4a] text-white shadow-xl ring-2 ring-white/70 transition hover:scale-105 ${abierto ? 'max-sm:hidden' : ''}`}>
        <span className="absolute inset-0 animate-latir rounded-full bg-[#25d366]/50" aria-hidden="true" />
        <RedIcono id="whatsapp" className="relative size-8" />
      </a>
    </>
  );
}
