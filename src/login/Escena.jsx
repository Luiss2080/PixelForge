import { Layers, Crop, ShieldCheck } from 'lucide-react';
import Yunque from '../components/Yunque';

const VENTAJAS = [
  [Layers, 'Recetas y lotes', 'Una receta para todas tus fotos.', 'bg-ambar text-carbon'],
  [Crop, 'Cinco formatos', 'Medidas listas para tus redes.', 'bg-brasa text-white'],
  [ShieldCheck, 'Privado de verdad', 'Nada sale de tu equipo.', 'bg-acero text-carbon'],
];

/** Zona de escena del acceso: titular, yunque y tres ventajas. En celular la tarjeta va sola. */
export default function Escena() {
  return (
    <div className="hidden justify-items-center gap-6 text-center text-hueso lg:grid">
      <Yunque className="w-64" />
      <p className="max-w-lg font-display text-4xl font-extrabold leading-tight xl:text-5xl">Aquí cada foto <span className="texto-brasa">se forja a tu manera</span></p>
      <ul className="grid w-full max-w-xl grid-cols-3 gap-3">
        {VENTAJAS.map(([Icono, titulo, texto, color], i) => (
          <li key={titulo} className="grid animate-subir content-start justify-items-center gap-2 rounded-3xl vidrio p-4" style={{ animationDelay: `${i * 0.15}s` }}>
            <span className={`grid size-12 place-items-center rounded-2xl ${color}`}><Icono className="size-6 animate-bambolear" aria-hidden="true" /></span>
            <span className="font-extrabold">{titulo}</span>
            <span className="text-sm text-hueso/75">{texto}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
