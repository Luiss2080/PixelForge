import { useState } from 'react';
import { ChevronDown, PanelLeftClose, PanelLeftOpen, LogOut, X } from 'lucide-react';
import Logo, { Marca } from '../components/Logo';
import Redes from '../components/Redes';
import { CATEGORIAS } from './navegacion';
import { ROLES } from '../lib/auth';

export default function Sidebar({ camino, conteos, sesion, onSalir, plegado, onPlegar, movilAbierto, onCerrarMovil }) {
  const [cerradas, setCerradas] = useState({});
  const compacto = plegado && !movilAbierto;
  return (
    <>
      {movilAbierto && <button type="button" aria-label="Cerrar menú" className="fixed inset-0 z-40 bg-carbon/70 lg:hidden" onClick={onCerrarMovil} />}
      <aside aria-label="Menú del panel" className={`fixed inset-y-0 left-0 z-50 flex flex-col gap-3 overflow-y-auto bg-ceniza p-3 text-hueso transition-all duration-300 lg:sticky lg:top-0 lg:h-screen ${movilAbierto ? 'w-72 translate-x-0' : '-translate-x-full lg:translate-x-0'} ${compacto ? 'lg:w-[4.75rem]' : 'lg:w-72'}`}>
        <div className="relative flex shrink-0 items-center justify-between gap-2 overflow-hidden rounded-2xl bg-gradient-to-br from-brasa to-ascua p-3">
          <div className="trama-clara absolute inset-0 opacity-50" aria-hidden="true" />
          <a href="#/" className="relative" aria-label="Ir a la web">{compacto ? <Marca /> : <Logo sobreBrasa />}</a>
          <button type="button" onClick={movilAbierto ? onCerrarMovil : onPlegar} aria-label={movilAbierto ? 'Cerrar menú' : plegado ? 'Expandir menú' : 'Plegar menú'} className="relative hidden size-9 place-items-center rounded-full bg-carbon/30 hover:bg-carbon/50 lg:grid">
            {plegado ? <PanelLeftOpen className="size-5" /> : <PanelLeftClose className="size-5" />}
          </button>
          <button type="button" onClick={onCerrarMovil} aria-label="Cerrar menú" className="relative grid size-9 place-items-center rounded-full bg-carbon/30 lg:hidden"><X className="size-5" /></button>
        </div>

        <nav className="grid gap-2">
          {CATEGORIAS.map((c) => {
            const abierta = !cerradas[c.id];
            const Icono = c.icono;
            return (
              <section key={c.id} className="rounded-2xl bg-hueso/5">
                <button type="button" aria-expanded={abierta} onClick={() => setCerradas({ ...cerradas, [c.id]: abierta })} title={compacto ? c.titulo : undefined} className="group/cat flex w-full items-center gap-3 rounded-2xl p-2.5 text-left hover:bg-hueso/5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl fondo-brasa text-white transition duration-300 group-hover/cat:-rotate-12 group-hover/cat:scale-110"><Icono className="size-5" aria-hidden="true" /></span>
                  {!compacto && <><span className="min-w-0 flex-1"><span className="block font-extrabold leading-tight">{c.titulo}</span><span className="block truncate text-xs text-tiza">{c.subtitulo}</span></span>
                    <ChevronDown className={`size-4 shrink-0 text-tiza transition ${abierta ? 'rotate-180' : ''}`} aria-hidden="true" /></>}
                </button>
                {abierta && (
                  <ul className={`grid gap-1 pb-2 ${compacto ? 'px-1.5' : 'ml-6 border-l-2 border-dotted border-hueso/20 pl-3 pr-2'}`}>
                    {c.modulos.map((m) => {
                      const activo = camino === m.ruta;
                      const MI = m.icono;
                      return (
                        <li key={m.id}>
                          <a href={`#${m.ruta}`} onClick={onCerrarMovil} aria-current={activo ? 'page' : undefined} title={compacto ? m.etiqueta : undefined}
                            className={`group flex min-h-11 items-center gap-2.5 rounded-xl border px-2 py-1.5 text-sm font-semibold transition ${compacto ? 'justify-center' : ''} ${activo ? 'border-ambar bg-ambar/15 text-ambar' : 'border-transparent hover:translate-x-1 hover:bg-hueso/10'}`}>
                            <span className={`grid size-8 shrink-0 place-items-center rounded-lg ${activo ? 'bg-ambar text-carbon' : 'bg-hueso/10'}`}><MI className="size-4 group-hover:animate-bambolear" aria-hidden="true" /></span>
                            {!compacto && <><span className="flex-1">{m.etiqueta}</span>
                              {m.contar && <span className="rounded-full bg-hueso/15 px-2 py-0.5 text-xs font-bold tabular-nums">{conteos[m.contar] ?? 0}</span>}
                              {activo && <span className="size-2 animate-latir rounded-full bg-ambar" aria-hidden="true" />}</>}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </section>
            );
          })}
        </nav>

        <div className="mt-auto grid gap-3">
          {!compacto && <Redes tamano="sm" />}
          <div className="rounded-2xl bg-hueso/5 p-3">
            <div className={`flex items-center gap-3 ${compacto ? 'justify-center' : ''}`}>
              <span className="relative grid size-10 shrink-0 place-items-center rounded-full fondo-brasa font-extrabold text-white">{sesion.corto[0]}<span className="absolute -right-0.5 -top-0.5 size-3 rounded-full border-2 border-ceniza bg-emerald-400" aria-label="En línea" /></span>
              {!compacto && <div className="min-w-0"><p className="truncate font-bold leading-tight">{sesion.corto}</p><p className="text-xs text-tiza">{ROLES[sesion.rol].etiqueta} · de ejemplo</p></div>}
            </div>
            <button type="button" onClick={onSalir} className="mt-3 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-hueso/10 font-bold transition hover:bg-red-600" aria-label="Cerrar sesión"><LogOut className="size-4" aria-hidden="true" />{!compacto && 'Cerrar sesión'}</button>
          </div>
        </div>
      </aside>
    </>
  );
}
