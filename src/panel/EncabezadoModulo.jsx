import { ChevronRight, Home } from 'lucide-react';
import Chispas from '../components/Chispas';
import Dibujo from '../components/Dibujo';
import Yunque from '../components/Yunque';

/** Encabezado de módulo: miga, ilustración animada, icono, título centrado y acciones. */
export default function EncabezadoModulo({ miga, icono: Icono, titulo, resaltado, subtitulo, acciones, dibujo }) {
  return (
    <header className="relative isolate flex min-h-[13rem] animate-subir flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-ceniza via-carbon to-hierro px-5 py-4 text-hueso shadow-xl">
      <div className="trama-pixeles absolute inset-0 -z-10" aria-hidden="true" />
      <div className="absolute -left-16 -top-20 -z-10 size-72 rounded-full bg-brasa/30 blur-3xl" aria-hidden="true" />
      <div className="absolute -bottom-24 -right-10 -z-10 size-72 rounded-full bg-acero/30 blur-3xl" aria-hidden="true" />
      <Chispas cantidad={12} className="-z-10" />
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 grid h-1.5 grid-cols-3"><i className="bg-ambar" /><i className="bg-brasa" /><i className="bg-acero" /></span>
      <nav aria-label="Miga de pan" className="text-xs text-tiza">
        <ol className="flex flex-wrap items-center gap-1">
          <li className="flex items-center gap-1"><Home className="size-3.5" aria-hidden="true" />Mi espacio</li>
          {miga.map((m, i) => (
            <li key={m} className="flex items-center gap-1"><ChevronRight className="size-3.5" aria-hidden="true" /><span className={i === miga.length - 1 ? 'font-bold text-ambar' : ''}>{m}</span></li>
          ))}
        </ol>
      </nav>
      <div className="grid items-center gap-3 py-2 text-center lg:grid-cols-[1fr_auto_1fr]">
        <div className="hidden justify-self-start lg:block">{dibujo ? <Dibujo nombre={dibujo} className="w-40" /> : <Yunque className="w-40" />}</div>
        <div className="grid justify-items-center gap-1.5">
          <span className="grid size-12 place-items-center rounded-2xl fondo-brasa text-white shadow-lg shadow-brasa/40"><Icono className="size-6" aria-hidden="true" /></span>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{titulo} <span className="texto-brasa">{resaltado}</span></h1>
          {subtitulo && <p className="max-w-xl text-sm text-hueso/75">{subtitulo}</p>}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2 lg:justify-end">{acciones}</div>
      </div>
    </header>
  );
}
