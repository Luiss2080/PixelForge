import { useEffect, useState } from 'react';
import { Menu, X, Hammer, LogIn, Phone, Clock } from 'lucide-react';
import Logo from '../components/Logo';
import Redes from '../components/Redes';
import Boton from '../components/Boton';
import { irASeccion } from '../lib/router';
import { useSesion } from '../lib/auth';

const ENLACES = [
  { id: 'demo', texto: 'Pruébalo' },
  { id: 'funciones', texto: 'Qué hace' },
  { id: 'recetas', texto: 'Recetas' },
  { id: 'planes', texto: 'Planes' },
  { id: 'preguntas', texto: 'Preguntas' },
];

export default function Header({ ruta, ir }) {
  const [abierto, setAbierto] = useState(false);
  const [fijo, setFijo] = useState(false);
  const { sesion } = useSesion();

  useEffect(() => {
    const alDesplazar = () => setFijo(window.scrollY > 40);
    alDesplazar();
    window.addEventListener('scroll', alDesplazar, { passive: true });
    return () => window.removeEventListener('scroll', alDesplazar);
  }, []);

  const saltar = (id) => { setAbierto(false); irASeccion(id, ruta, ir); };

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden bg-ceniza text-xs text-tiza md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-1.5">
          <p className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5"><Phone className="size-3.5 text-ambar" aria-hidden="true" />+591 70000000 (de ejemplo)</span>
            <span className="inline-flex items-center gap-1.5"><Clock className="size-3.5 text-ambar" aria-hidden="true" />Lun a sáb, 8:00 a 19:00 · Santa Cruz de la Sierra</span>
          </p>
          <Redes tamano="sm" />
        </div>
      </div>
      <nav aria-label="Principal" className={`border-b transition duration-300 ${fijo ? 'border-hueso/10 bg-carbon/95 backdrop-blur' : 'border-transparent bg-carbon'}`}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <a href="#/" aria-label="PixelForge, inicio"><Logo /></a>
          <ul className="hidden items-center gap-1 lg:flex">
            {ENLACES.map((e) => (
              <li key={e.id}>
                <button type="button" onClick={() => saltar(e.id)} className="rounded-full px-4 py-2 text-sm font-semibold text-hueso/80 transition hover:bg-hueso/10 hover:text-ambar">{e.texto}</button>
              </li>
            ))}
          </ul>
          <div className="hidden items-center gap-2 lg:flex">
            <Boton variante="borde" icono={LogIn} href={sesion ? '#/panel' : '#/login'}>{sesion ? 'Mi espacio' : 'Entrar'}</Boton>
            <Boton icono={Hammer} href="#/editor">Abrir el editor</Boton>
          </div>
          <button type="button" className="grid size-11 place-items-center rounded-full bg-hueso/10 lg:hidden" aria-expanded={abierto} aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setAbierto(!abierto)}>
            {abierto ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {abierto && (
          <div className="animate-subir border-t border-hueso/10 bg-carbon px-4 pb-5 pt-3 lg:hidden">
            <ul className="grid gap-1 text-center">
              {ENLACES.map((e) => (
                <li key={e.id}><button type="button" onClick={() => saltar(e.id)} className="w-full rounded-xl px-4 py-3 text-base font-semibold hover:bg-hueso/10">{e.texto}</button></li>
              ))}
            </ul>
            <div className="mt-3 grid gap-2">
              <Boton icono={Hammer} href="#/editor">Abrir el editor</Boton>
              <Boton variante="borde" icono={LogIn} href={sesion ? '#/panel' : '#/login'}>{sesion ? 'Mi espacio' : 'Entrar'}</Boton>
            </div>
            <Redes className="mt-4" />
          </div>
        )}
      </nav>
    </header>
  );
}
