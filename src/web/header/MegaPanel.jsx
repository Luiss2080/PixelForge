import { useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import Dibujo from '../../components/Dibujo';
import { whatsappUrl } from '../../lib/redes';

/** Megamenú de un grupo: flecha hacia su botón, contador, vista previa y franja inferior. */
export default function MegaPanel({ grupo, flecha, onElegir, onEntrar, onSalir }) {
  const [activo, setActivo] = useState(0);
  const vista = grupo.items[activo] ?? grupo.items[0];
  const izquierda = `clamp(28px, calc(50% + ${flecha}px), calc(100% - 28px))`;
  return (
    <div id={`menu-${grupo.id}`} role="region" aria-label={`Menú ${grupo.etiqueta}`} onMouseEnter={onEntrar} onMouseLeave={onSalir}
      className="absolute left-1/2 top-full z-50 w-[46rem] max-w-[calc(100vw-2rem)] -translate-x-1/2 pt-3">
      <div className="animate-subir">
        <span aria-hidden="true" className="absolute top-1.5 z-10 size-3 -translate-x-1/2 rotate-45 border-l border-t border-brasa bg-ceniza" style={{ left: izquierda }} />
        <div className="relative overflow-hidden rounded-3xl border border-brasa/40 bg-ceniza shadow-2xl shadow-black/70">
          <span aria-hidden="true" className="trama-pixeles absolute inset-0" />
          <span aria-hidden="true" className="absolute inset-x-0 top-0 grid h-1 grid-cols-3"><i className="bg-ambar" /><i className="bg-brasa" /><i className="bg-acero" /></span>
          <div className="relative grid grid-cols-[1.35fr_1fr] gap-3 p-4">
            <div>
              <p className="mb-2 flex items-center gap-2 px-2 text-xs font-extrabold uppercase tracking-[0.16em] text-ambar">{grupo.etiqueta}<span className="rounded-full bg-hueso/10 px-2 py-0.5 text-hueso">{grupo.items.length}</span></p>
              <ul className="grid gap-1">
                {grupo.items.map((it, i) => (
                  <li key={it.titulo}>
                    <button type="button" onClick={() => onElegir(it)} onMouseEnter={() => setActivo(i)} onFocus={() => setActivo(i)} className={`group flex w-full items-center gap-3 rounded-2xl p-2 text-left transition ${activo === i ? 'bg-hueso/10' : ''}`}>
                      <span className={`grid size-10 shrink-0 place-items-center rounded-xl transition ${activo === i ? 'fondo-brasa text-white' : 'bg-hueso/10 text-ambar'}`}><it.icono className="size-5" aria-hidden="true" /></span>
                      <span className="min-w-0 flex-1"><span className="block font-bold text-hueso">{it.titulo}</span><span className="block text-xs text-tiza">{it.texto}</span></span>
                      <ArrowRight className={`size-4 shrink-0 text-ambar transition ${activo === i ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'}`} aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div key={vista.titulo} className="grid animate-subir content-center justify-items-center gap-3 rounded-2xl bg-gradient-to-br from-hierro to-carbon p-4 text-center">
              <Dibujo nombre={vista.vista} className="w-36" />
              <p className="font-display text-lg font-extrabold text-hueso">{vista.titulo}</p>
              <p className="text-xs text-tiza">{vista.detalle ?? vista.texto}</p>
            </div>
          </div>
          <div className="relative flex items-center justify-between gap-4 border-t border-hueso/10 bg-carbon/60 px-5 py-3">
            <p className="flex items-center gap-2 text-xs text-tiza"><span className="size-2 animate-latir rounded-full bg-emerald-400" aria-hidden="true" />Tus fotos nunca salen de tu equipo.</p>
            <a href={whatsappUrl(`Hola PixelForge, tengo una consulta sobre ${grupo.etiqueta.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-full fondo-brasa px-4 py-2 text-xs font-extrabold text-white transition hover:-translate-y-0.5"><MessageCircle className="size-4" aria-hidden="true" />Consultar</a>
          </div>
        </div>
      </div>
    </div>
  );
}
