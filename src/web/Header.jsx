import { useEffect, useRef, useState } from 'react';
import { Menu, Hammer, ChevronDown, ArrowRight, Search } from 'lucide-react';
import Logo from '../components/Logo';
import BarraAviso from './header/BarraAviso';
import MegaPanel from './header/MegaPanel';
import MenuCuenta from './header/MenuCuenta';
import Buscador from './header/Buscador';
import Cajon from './header/Cajon';
import { irASeccion } from '../lib/router';
import { useSesion } from '../lib/auth';
import { MENU_GRUPOS, MENU_ENLACES } from '../datos/menuWeb';

export default function Header({ ruta, ir }) {
  const [movil, setMovil] = useState(false);
  const [buscar, setBuscar] = useState(false);
  const [menu, setMenu] = useState(null);
  const [flecha, setFlecha] = useState(0);
  const [fijo, setFijo] = useState(false);
  const barra = useRef(null);
  const espera = useRef(null);
  const { sesion } = useSesion();

  useEffect(() => {
    const alDesplazar = () => setFijo(window.scrollY > 60);
    alDesplazar();
    window.addEventListener('scroll', alDesplazar, { passive: true });
    return () => { window.removeEventListener('scroll', alDesplazar); clearTimeout(espera.current); };
  }, []);
  useEffect(() => {
    const teclas = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setBuscar(true); }
      if (e.key === 'Escape') setMenu(null);
    };
    window.addEventListener('keydown', teclas);
    return () => window.removeEventListener('keydown', teclas);
  }, []);

  const abrir = (id, boton) => {
    clearTimeout(espera.current);
    const b = boton.getBoundingClientRect();
    const h = barra.current.getBoundingClientRect();
    setFlecha(Math.round(b.left + b.width / 2 - (h.left + h.width / 2)));
    setMenu(id);
  };
  const cerrarLuego = () => { clearTimeout(espera.current); espera.current = setTimeout(() => setMenu(null), 160); };
  const elegir = (it) => {
    setMenu(null); setMovil(false); setBuscar(false);
    if (it.href) ir(it.href.replace('#', '')); else irASeccion(it.seccion, ruta, ir);
  };
  const grupo = MENU_GRUPOS.find((g) => g.id === menu);

  return (
    <header className="sticky top-0 z-50">
      <BarraAviso oculta={fijo} />
      <nav ref={barra} aria-label="Principal" className={`relative border-b transition duration-300 ${fijo ? 'border-hueso/10 bg-carbon/95 shadow-lg shadow-black/40' : 'border-transparent bg-carbon'}`}>
        <div className={`mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 transition-all duration-300 sm:px-6 ${fijo ? 'h-14' : 'h-[4.5rem]'}`}>
          <a href="#/" aria-label="PixelForge, inicio" className="rounded-lg transition hover:scale-[1.03]"><Logo /></a>
          <div className="hidden h-full items-center lg:flex">
            {MENU_GRUPOS.map((g) => (
              <button key={g.id} type="button" aria-expanded={menu === g.id} aria-controls={`menu-${g.id}`} onMouseEnter={(e) => abrir(g.id, e.currentTarget)} onMouseLeave={cerrarLuego}
                onClick={(e) => (menu === g.id ? setMenu(null) : abrir(g.id, e.currentTarget))} className={`relative flex min-h-11 items-center gap-1 px-3 text-sm font-bold transition ${menu === g.id ? 'text-ambar' : 'text-hueso/85 hover:text-ambar'}`}>
                {g.etiqueta}<ChevronDown className={`size-4 transition ${menu === g.id ? 'rotate-180' : ''}`} aria-hidden="true" />
                <span aria-hidden="true" className={`absolute inset-x-3 bottom-1 h-0.5 origin-left rounded-full bg-brasa transition-transform duration-300 ${menu === g.id ? 'scale-x-100' : 'scale-x-0'}`} />
              </button>
            ))}
            {MENU_ENLACES.map((e) => <button key={e.etiqueta} type="button" onClick={() => elegir(e)} className="min-h-11 rounded-full px-3 text-sm font-bold text-hueso/85 transition hover:text-ambar">{e.etiqueta}</button>)}
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setBuscar(true)} aria-label="Buscar (Ctrl K)" className="flex size-11 items-center justify-center gap-2 rounded-full border border-hueso/20 bg-hueso/5 text-sm text-tiza transition hover:border-ambar hover:text-ambar xl:w-auto xl:px-4">
              <Search className="size-5" aria-hidden="true" /><kbd className="hidden rounded bg-hueso/10 px-1.5 text-xs font-bold xl:inline">Ctrl K</kbd>
            </button>
            <MenuCuenta sesion={sesion} />
            <a href="#/editor" className="barrido hidden min-h-11 items-center gap-2 rounded-full fondo-brasa px-5 text-sm font-extrabold uppercase tracking-wide text-white shadow-lg shadow-brasa/30 transition hover:-translate-y-0.5 sm:inline-flex"><Hammer className="size-4" aria-hidden="true" />Abrir el editor<ArrowRight className="size-4" aria-hidden="true" /></a>
            <button type="button" className="grid size-11 place-items-center rounded-full bg-hueso/10 lg:hidden" aria-expanded={movil} aria-label="Abrir menú" onClick={() => setMovil(true)}><Menu className="size-5" /></button>
          </div>
        </div>
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 grid h-0.5 grid-cols-3"><i className="bg-ambar" /><i className="bg-brasa" /><i className="bg-acero" /></span>
        {grupo && <div className="hidden lg:block"><MegaPanel key={grupo.id} grupo={grupo} flecha={flecha} onElegir={elegir} onEntrar={() => clearTimeout(espera.current)} onSalir={cerrarLuego} /></div>}
      </nav>
      {movil && <Cajon sesion={sesion} onCerrar={() => setMovil(false)} onElegir={elegir} onBuscar={() => { setMovil(false); setBuscar(true); }} />}
      {buscar && <Buscador onElegir={elegir} onClose={() => setBuscar(false)} />}
    </header>
  );
}
