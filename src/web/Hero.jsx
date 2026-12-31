import { Hammer, Play, ShieldCheck, Star } from 'lucide-react';
import Boton from '../components/Boton';
import Chispas from '../components/Chispas';
import Comparador from '../components/Comparador';
import { cssFiltroCompleto } from '../filters';
import { irASeccion } from '../lib/router';

const FORJADA = cssFiltroCompleto({ brillo: 108, contraste: 125, saturacion: 135, tono: -6 });

export default function Hero({ ruta, ir }) {
  return (
    <section className="relative isolate overflow-hidden bg-carbon">
      <div className="trama-pixeles absolute inset-0 -z-10" aria-hidden="true" />
      <div className="absolute -left-40 top-10 -z-10 size-[34rem] rounded-full bg-brasa/25 blur-[120px]" aria-hidden="true" />
      <div className="absolute -right-32 bottom-0 -z-10 size-[30rem] rounded-full bg-acero/20 blur-[120px]" aria-hidden="true" />
      <Chispas cantidad={22} className="-z-10" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:py-24">
        <div className="text-center lg:text-left">
          <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-ambar/40 bg-ambar/10 px-4 py-1.5 text-sm font-bold text-ambar lg:mx-0">
            <ShieldCheck className="size-4" aria-hidden="true" /> Tus fotos nunca salen de tu equipo
          </p>
          <h1 className="mt-6 text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">
            Forja cada foto <span className="texto-brasa">hasta que brille</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-hueso/80 lg:mx-0">
            Editor en el navegador con filtros en vivo, recetas que se repiten con un clic y una temperatura de forja que te dice cuánto trabajaste cada imagen.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Boton icono={Hammer} href="#/editor" className="w-full sm:w-auto">Abrir el editor gratis</Boton>
            <Boton variante="borde" icono={Play} className="w-full sm:w-auto" onClick={() => irASeccion('demo', ruta, ir)}>Probar la demo</Boton>
          </div>
          <p className="mt-6 flex items-center justify-center gap-2 text-sm text-tiza lg:justify-start">
            <span className="flex text-ambar" aria-hidden="true">{Array.from({ length: 5 }, (_, i) => <Star key={i} className="size-4 fill-current" />)}</span>
            Opiniones de ejemplo de fotógrafos de Santa Cruz
          </p>
        </div>
        <div className="relative animate-flotar">
          <div className="absolute -inset-3 rounded-[2rem] fondo-brasa opacity-70 blur-xl" aria-hidden="true" />
          <div className="relative rounded-[1.75rem] border border-hueso/15 bg-ceniza p-3 shadow-2xl">
            <Comparador src="/muestras/atardecer.svg" filtro={FORJADA} alt="Ilustración de un atardecer en la llanura cruceña" inicio={45} />
            <p className="px-2 pb-1 pt-3 text-center text-sm text-tiza">Arrastra la línea: así cambia una imagen al forjarla.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
