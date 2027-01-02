import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { CaraChispa } from './CaraChispa';
import { whatsappUrl } from '../lib/redes';

const EJEMPLOS = ['retocar las fotos de mi catálogo', 'una receta para mis retratos', 'fotos listas para Instagram', 'escaneos legibles en blanco y negro', 'quitar el tono amarillo de mis fotos'];

/** Banda «completa la frase»: el ejemplo cambia solo y el mensaje se envía por WhatsApp. */
export default function BandaCierre() {
  const [i, setI] = useState(0);
  const [texto, setTexto] = useState('');
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => setI((x) => (x + 1) % EJEMPLOS.length), 2800);
    return () => clearInterval(t);
  }, []);
  const mensaje = `Hola PixelForge, necesito ${texto.trim() || EJEMPLOS[i]}.`;

  return (
    <div id="cierre" className="grid scroll-mt-24 items-center gap-8 py-12 lg:grid-cols-2">
      <div className="text-center lg:text-left">
        <h2 className="text-4xl font-extrabold leading-tight sm:text-5xl">Cuéntanos tu foto.<br /><span className="texto-brasa">Armamos la receta.</span></h2>
        <p className="mt-3 text-hueso/75">Completa la frase y seguimos la charla por WhatsApp.</p>
      </div>
      <form className="relative pt-16" onSubmit={(e) => { e.preventDefault(); window.open(whatsappUrl(mensaje), '_blank', 'noopener'); }}>
        <span className="absolute left-6 top-0 grid size-[4.5rem] place-items-center rounded-full bg-carbon ring-2 ring-brasa" aria-hidden="true"><CaraChispa className="size-12 animate-flotar" mira /></span>
        <div className="flex flex-col gap-2 rounded-3xl border border-brasa/50 bg-hueso/5 p-2 shadow-[0_0_30px_rgb(255_90_31/0.18)] sm:flex-row sm:items-center sm:rounded-full">
          <label className="flex min-w-0 flex-1 items-center gap-2 px-4 py-2">
            <span className="font-extrabold text-ambar">Necesito</span>
            <input value={texto} onChange={(e) => setTexto(e.target.value)} placeholder={`${EJEMPLOS[i]}…`} aria-label="Completa la frase: Necesito" className="min-w-0 flex-1 bg-transparent text-sm text-hueso placeholder:text-hueso/60 focus:outline-none" />
          </label>
          <button type="submit" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full fondo-brasa px-4 text-sm font-extrabold text-white transition hover:brightness-110"><MessageCircle className="size-5" aria-hidden="true" />Enviar por WhatsApp</button>
        </div>
      </form>
    </div>
  );
}
