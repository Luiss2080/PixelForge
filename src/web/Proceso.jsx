import { Upload, Hammer, Droplets } from 'lucide-react';
import Aparece from '../components/Aparece';
import Dibujo from '../components/Dibujo';
import Yunque from '../components/Yunque';

const PASOS = [
  [Upload, 'Calienta', 'Arrastra tu foto al editor. Se abre al instante, sin registrarte ni subir nada.'],
  [Hammer, 'Golpea', 'Ajusta con los deslizadores o aplica una receta. Mira el antes y después mientras trabajas.'],
  [Droplets, 'Templa', 'Elige formato y calidad, descarga y guarda el proyecto en tu espacio.'],
];

export default function Proceso() {
  return (
    <section className="relative overflow-hidden fondo-brasa py-20 text-carbon">
      <div className="trama-clara absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="absolute -left-6 top-10 hidden opacity-90 xl:block"><Dibujo nombre="proyectos" className="w-52" /></div>
      <div className="absolute right-2 top-10 hidden xl:block"><Yunque className="w-52" /></div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <header className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-carbon px-4 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-ambar">Cómo funciona</p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">Tres golpes y tu foto está lista</h2>
        </header>
        <ol className="relative mt-12 grid gap-8 md:grid-cols-3">
          <li aria-hidden="true" className="absolute inset-x-[16%] top-0 hidden h-1 rounded-full bg-[repeating-linear-gradient(90deg,var(--color-carbon)_0_14px,transparent_14px_24px)] md:block" />
          {PASOS.map(([Icono, titulo, texto], i) => (
            <Aparece como="li" key={titulo} retraso={i * 160}>
              <div className="barrido group relative h-full !overflow-visible rounded-3xl bg-carbon p-8 pt-12 text-center text-hueso shadow-2xl transition duration-300 hover:-translate-y-2">
              <span aria-hidden="true" className="absolute -top-6 left-1/2 z-10 grid size-12 -translate-x-1/2 place-items-center rounded-2xl bg-ambar font-display text-xl font-extrabold text-carbon">{i + 1}</span>
              <span className="mx-auto grid size-20 place-items-center rounded-full border-2 border-dashed border-ambar/40 transition group-hover:border-solid"><Icono className="size-10 animate-bambolear text-ambar" aria-hidden="true" /></span>
              <h3 className="mt-4 text-2xl font-extrabold">{titulo}</h3>
              <p className="mt-2 text-hueso/75">{texto}</p>
              </div>
            </Aparece>
          ))}
        </ol>
      </div>
    </section>
  );
}
