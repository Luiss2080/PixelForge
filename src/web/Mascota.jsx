import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { CaraChispa } from './CaraChispa';
import ChatVentana from './chat/ChatVentana';
import WidgetWhatsApp from './WidgetWhatsApp';

const visto = () => { try { return window.sessionStorage.getItem('pf.chat.visto') === '1'; } catch { return false; } };

/** Botones flotantes: Chispa (chat) a la izquierda y WhatsApp a la derecha. */
export default function Mascota() {
  const [abierto, setAbierto] = useState(false);
  const [nuevo, setNuevo] = useState(() => !visto());
  const [globo, setGlobo] = useState(false);

  useEffect(() => {
    if (!nuevo) return undefined;
    const entra = setTimeout(() => setGlobo(true), 3500);
    const sale = setTimeout(() => setGlobo(false), 11000);
    return () => { clearTimeout(entra); clearTimeout(sale); };
  }, [nuevo]);

  const alternar = () => {
    setAbierto(!abierto); setNuevo(false); setGlobo(false);
    try { window.sessionStorage.setItem('pf.chat.visto', '1'); } catch { /* sin almacenamiento */ }
  };

  return (
    <>
      {abierto && <div className="flotante"><ChatVentana onClose={() => setAbierto(false)} /></div>}
      {globo && !abierto && (
        <div className="flotante fixed bottom-24 left-4 z-[74] flex max-w-60 animate-subir items-start gap-2 rounded-2xl rounded-bl-md bg-hueso p-3 text-sm font-bold text-carbon shadow-xl ring-2 ring-brasa">
          <button type="button" onClick={alternar} className="text-left">¡Hola! ¿Armamos juntos tu receta?</button>
          <button type="button" onClick={() => setGlobo(false)} aria-label="Cerrar saludo" className="grid size-6 shrink-0 place-items-center rounded-full bg-carbon/10"><X className="size-3.5" /></button>
        </div>
      )}
      <button type="button" onClick={alternar} aria-expanded={abierto} aria-label={abierto ? 'Cerrar el chat' : 'Abrir el chat con Chispa'}
        className={`flotante fixed bottom-4 left-4 z-[75] grid size-16 place-items-center rounded-full bg-carbon shadow-xl shadow-black/50 ring-2 ring-brasa transition hover:scale-105 ${abierto ? 'max-sm:hidden' : ''}`}>
        {!abierto && <span className="absolute inset-0 animate-latir rounded-full ring-4 ring-brasa/40" aria-hidden="true" />}
        <span className="animate-flotar"><CaraChispa className="size-11" mira /></span>
        {nuevo ? <span role="img" aria-label="1 mensaje nuevo" className="absolute -right-1 -top-1 grid size-6 place-items-center rounded-full bg-red-600 text-xs font-extrabold text-white">1</span>
          : <span role="img" aria-label="En línea" className="absolute bottom-0.5 right-0.5 size-4 rounded-full border-2 border-carbon bg-emerald-400" />}
      </button>
      <WidgetWhatsApp oculto={abierto} />
    </>
  );
}
