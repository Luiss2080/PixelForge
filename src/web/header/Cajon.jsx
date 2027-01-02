import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, Hammer, LogIn, X, Search } from 'lucide-react';
import Logo from '../../components/Logo';
import Redes from '../../components/Redes';
import { useCapa } from '../../lib/capas';
import { useTrampaFoco } from '../../lib/foco';
import { MENU_GRUPOS, MENU_ENLACES } from '../../datos/menuWeb';

const enlace = 'flex min-h-12 w-full items-center gap-3 rounded-xl px-3 text-left font-semibold hover:bg-hueso/10';

/** Menú de celular a pantalla completa, fuera de la cabecera; mientras está abierto esconde los flotantes. */
export default function Cajon({ sesion, onCerrar, onElegir, onBuscar }) {
  const [plegado, setPlegado] = useState(null);
  const caja = useRef(null);
  useCapa(onCerrar);
  useTrampaFoco(caja);
  useEffect(() => {
    document.body.classList.add('menu-abierto');
    document.body.style.overflow = 'hidden';
    return () => { document.body.classList.remove('menu-abierto'); document.body.style.overflow = ''; };
  }, []);

  return createPortal(
    <div ref={caja} id="cajon-menu" role="dialog" aria-modal="true" aria-label="Menú" className="fixed inset-0 z-[85] animate-subir overflow-y-auto bg-carbon px-4 pb-8 text-hueso lg:hidden">
      <div className="sticky top-0 z-10 -mx-4 flex h-16 items-center justify-between border-b border-brasa bg-carbon px-4">
        <Logo />
        <button type="button" onClick={onCerrar} aria-label="Cerrar menú" className="grid size-11 place-items-center rounded-full bg-hueso/10"><X className="size-5" /></button>
      </div>
      <button type="button" onClick={onBuscar} className={`${enlace} mt-4 border border-hueso/20`}><Search className="size-5 text-ambar" aria-hidden="true" />Buscar</button>
      <ul className="mt-3 grid gap-2">
        {MENU_GRUPOS.map((g) => (
          <li key={g.id} className="rounded-2xl bg-hueso/5">
            <button type="button" aria-expanded={plegado === g.id} onClick={() => setPlegado(plegado === g.id ? null : g.id)} className="flex min-h-12 w-full items-center gap-2 px-4 text-lg font-extrabold">
              {g.etiqueta}<span className="rounded-full bg-hueso/10 px-2 text-xs">{g.items.length}</span>
              <ChevronDown className={`ml-auto size-5 transition ${plegado === g.id ? 'rotate-180 text-ambar' : ''}`} aria-hidden="true" />
            </button>
            {plegado === g.id && (
              <ul className="grid animate-subir gap-1 px-2 pb-2">
                {g.items.map((it) => (
                  <li key={it.titulo}><button type="button" onClick={() => onElegir(it)} className={enlace}>
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-hueso/10 text-ambar"><it.icono className="size-5" aria-hidden="true" /></span>
                    <span><span className="block">{it.titulo}</span><span className="block text-xs font-normal text-tiza">{it.texto}</span></span>
                  </button></li>
                ))}
              </ul>
            )}
          </li>
        ))}
        {MENU_ENLACES.map((e) => <li key={e.etiqueta}><button type="button" onClick={() => onElegir(e)} className={`${enlace} bg-hueso/5 text-lg font-extrabold`}><e.icono className="size-5 text-ambar" aria-hidden="true" />{e.etiqueta}</button></li>)}
      </ul>
      <a href="#/editor" onClick={onCerrar} className="mt-5 flex min-h-12 items-center justify-center gap-2 rounded-full fondo-brasa font-extrabold text-white"><Hammer className="size-5" aria-hidden="true" />Abrir el editor</a>
      <a href={sesion ? '#/panel' : '#/login'} onClick={onCerrar} className="mt-2 flex min-h-12 items-center justify-center gap-2 rounded-full border border-hueso/30 font-extrabold"><LogIn className="size-5" aria-hidden="true" />{sesion ? 'Mi espacio' : 'Iniciar sesión'}</a>
      <Redes className="mt-5" />
    </div>,
    document.body,
  );
}
