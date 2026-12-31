import { Upload, Hammer, Droplets } from 'lucide-react';
import Titulo from './Titulo';

const PASOS = [
  [Upload, 'Calienta', 'Arrastra tu foto al editor. Se abre al instante, sin registrarte ni subir nada.'],
  [Hammer, 'Golpea', 'Ajusta con los deslizadores o aplica una receta. Mira el antes y después mientras trabajas.'],
  [Droplets, 'Templa', 'Elige formato y calidad, descarga y guarda el proyecto en tu espacio.'],
];

export default function Proceso() {
  return (
    <section className="relative overflow-hidden fondo-brasa py-20 text-carbon">
      <div className="trama-clara absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <header className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-carbon px-4 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-ambar">Cómo funciona</p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">Tres golpes y tu foto está lista</h2>
        </header>
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {PASOS.map(([Icono, titulo, texto], i) => (
            <li key={titulo} className="relative rounded-3xl bg-carbon p-8 pt-12 text-center text-hueso shadow-2xl transition duration-300 hover:-translate-y-2">
              <span className="absolute -top-6 left-1/2 grid size-12 -translate-x-1/2 place-items-center rounded-2xl bg-ambar font-display text-xl font-extrabold text-carbon">{i + 1}</span>
              <Icono className="mx-auto size-10 text-ambar" aria-hidden="true" />
              <h3 className="mt-4 text-2xl font-extrabold">{titulo}</h3>
              <p className="mt-2 text-hueso/75">{texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
