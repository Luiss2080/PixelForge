import { useEffect, useState } from 'react';
import { Menu, X, Hammer, User, Phone, Clock, ChevronDown, ArrowRight } from 'lucide-react';
import Logo from '../components/Logo';
import Redes from '../components/Redes';
import MenuGrupo from './MenuGrupo';
import { irASeccion } from '../lib/router';
import { useSesion } from '../lib/auth';
import { MENU_GRUPOS, MENU_ENLACES } from '../datos/menuWeb';
import { useCapa } from '../lib/capas';

const ENLACE_MOVIL = 'flex min-h-12 w-full items-center gap-3 rounded-xl px-3 text-left font-semibold hover:bg-hueso/10';

export default function Header({ ruta, ir }) {
  const [abierto, setAbierto] = useState(false);
  const [grupo, setGrupo] = useState(null);
  const [plegado, setPlegado] = useState(null);
  const [fijo, setFijo] = useState(false);
  const { sesion } = useSesion();
  const destino = sesion ? '#/panel' : '#/login';

  useEffect(() => {
    const alDesplazar = () => setFijo(window.scrollY > 40);
    alDesplazar();
    window.addEventListener('scroll', alDesplazar, { passive: true });
    return () => window.removeEventListener('scroll', alDesplazar);
  }, []);
  useEffect(() => { document.body.style.overflow = abierto ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [abierto]);

  const elegir = (it) => {
    setGrupo(null); setAbierto(false);
    if (it.href) ir(it.href.replace('#', '')); else irASeccion(it.seccion, ruta, ir);
  };

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden bg-ceniza text-xs text-tiza lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-1.5">
          <p className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5"><Phone className="size-3.5 text-ambar" aria-hidden="true" />+591 70000000 (de ejemplo)</span>
            <span className="inline-flex items-center gap-1.5"><Clock className="size-3.5 text-ambar" aria-hidden="true" />Lun a sáb, 8:00 a 19:00 · Santa Cruz de la Sierra</span>
          </p>
          <Redes tamano="sm" />
        </div>
      </div>
      <nav aria-label="Principal" className={`border-b transition duration-300 ${fijo ? 'border-hueso/10 bg-carbon/95 shadow-lg shadow-black/40 backdrop-blur' : 'border-transparent bg-carbon'}`}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <a href="#/" aria-label="PixelForge, inicio" className="rounded-lg"><Logo /></a>
          <div className="hidden items-center gap-0.5 lg:flex">
            {MENU_GRUPOS.map((g) => (
              <MenuGrupo key={g.id} grupo={g} abierto={grupo === g.id} onAlternar={(v) => setGrupo(v ? g.id : null)} onCerrar={() => setGrupo(null)} onElegir={elegir} />
            ))}
            {MENU_ENLACES.map((e) => (
              <button key={e.etiqueta} type="button" onClick={() => elegir(e)} className="min-h-11 rounded-full px-3.5 text-sm font-bold text-hueso/85 transition hover:text-ambar">{e.etiqueta}</button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <a href={destino} aria-label={sesion ? 'Ir a Mi espacio' : 'Iniciar sesión'} title={sesion ? 'Mi espacio' : 'Entrar'} className="grid size-11 place-items-center rounded-full border border-hueso/20 bg-hueso/5 transition hover:border-ambar hover:text-ambar"><User className="size-5" aria-hidden="true" /></a>
            <a href="#/editor" className="hidden min-h-11 items-center gap-2 rounded-full fondo-brasa px-5 text-sm font-extrabold uppercase tracking-wide text-white shadow-lg shadow-brasa/30 transition hover:-translate-y-0.5 hover:brightness-110 sm:inline-flex"><Hammer className="size-4" aria-hidden="true" />Abrir el editor<ArrowRight className="size-4" aria-hidden="true" /></a>
            <button type="button" className="grid size-11 place-items-center rounded-full bg-hueso/10 lg:hidden" aria-expanded={abierto} aria-controls="cajon-menu" aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setAbierto(!abierto)}>
              {abierto ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </nav>
      {abierto && <Cajon onCerrar={() => setAbierto(false)} plegado={plegado} setPlegado={setPlegado} elegir={elegir} />}
    </header>
  );
}

/** Cajón del menú en celular: grupos plegables, a pantalla completa bajo la barra. */
function Cajon({ onCerrar, plegado, setPlegado, elegir }) {
  useCapa(onCerrar);
  return (
    <div id="cajon-menu" className="fixed inset-x-0 bottom-0 top-16 z-40 animate-subir overflow-y-auto bg-carbon px-4 pb-8 pt-4 lg:hidden">
      <ul className="grid gap-2">
        {MENU_GRUPOS.map((g) => (
          <li key={g.id} className="rounded-2xl bg-hueso/5">
            <button type="button" aria-expanded={plegado === g.id} onClick={() => setPlegado(plegado === g.id ? null : g.id)} className="flex min-h-12 w-full items-center justify-between px-4 text-lg font-extrabold">
              {g.etiqueta}<ChevronDown className={`size-5 transition ${plegado === g.id ? 'rotate-180 text-ambar' : ''}`} aria-hidden="true" />
            </button>
            {plegado === g.id && (
              <ul className="grid gap-1 px-2 pb-2">
                {g.items.map((it) => (
                  <li key={it.titulo}><button type="button" onClick={() => elegir(it)} className={ENLACE_MOVIL}>
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-hueso/10 text-ambar"><it.icono className="size-5" aria-hidden="true" /></span>
                    <span><span className="block">{it.titulo}</span><span className="block text-xs font-normal text-tiza">{it.texto}</span></span>
                  </button></li>
                ))}
              </ul>
            )}
          </li>
        ))}
        {MENU_ENLACES.map((e) => <li key={e.etiqueta}><button type="button" onClick={() => elegir(e)} className={`${ENLACE_MOVIL} bg-hueso/5 text-lg font-extrabold`}><e.icono className="size-5 text-ambar" aria-hidden="true" />{e.etiqueta}</button></li>)}
      </ul>
      <a href="#/editor" className="mt-5 flex min-h-12 items-center justify-center gap-2 rounded-full fondo-brasa font-extrabold text-white"><Hammer className="size-5" aria-hidden="true" />Abrir el editor</a>
      <Redes className="mt-5" />
    </div>
  );
}
