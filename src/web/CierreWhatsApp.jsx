import { MessageCircle } from 'lucide-react';
import Chispas from '../components/Chispas';
import { whatsappUrl } from '../lib/redes';

export default function CierreWhatsApp() {
  return (
    <section id="cierre" className="relative isolate scroll-mt-24 overflow-hidden bg-gradient-to-br from-ascua via-brasa to-ambar py-20 text-center text-carbon">
      <div className="trama-clara absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
      <Chispas cantidad={16} className="-z-10" />
      <div className="mx-auto max-w-3xl px-4">
        <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">¿Hablamos de tu próximo proyecto?</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg font-medium">Cuéntanos qué fotos editas y te ayudamos a armar tu primera receta. Respondemos en horario de oficina, hora de Bolivia.</p>
        <a href={whatsappUrl('Hola PixelForge, quiero armar mi primera receta.')} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-carbon px-8 font-extrabold text-hueso shadow-xl transition hover:-translate-y-1 hover:bg-hierro">
          <MessageCircle className="size-5 text-[#25d366]" aria-hidden="true" />Escribir por WhatsApp
        </a>
      </div>
    </section>
  );
}
