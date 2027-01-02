import { ArrowUp, Hammer, SlidersHorizontal, Layers, Gem, CircleHelp, ShieldCheck, FileText, Cookie, Camera, Store, Printer, Share2, LogIn } from 'lucide-react';
import Logo from '../components/Logo';
import Redes from '../components/Redes';
import BandaCierre from './BandaCierre';
import ContactoFooter from './ContactoFooter';
import AvisoCookies from './AvisoCookies';
import Aparece from '../components/Aparece';
import { irASeccion } from '../lib/router';

const Titulo = ({ children }) => (
  <h3 className="mb-5 flex items-center justify-center gap-2.5 text-base font-extrabold">
    <span className="size-2 rotate-45 bg-brasa" aria-hidden="true" />{children}
  </h3>
);
const Ficha = ({ icono: Icono, children, ...props }) => (
  <button type="button" {...props} className="group flex w-full items-center gap-3 rounded-xl p-1.5 text-left text-hueso/85 transition hover:bg-hueso/5 hover:text-ambar">
    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-hueso/10 text-ambar transition group-hover:fondo-brasa group-hover:text-white"><Icono className="size-4 group-hover:animate-bambolear" aria-hidden="true" /></span>{children}
  </button>
);

export default function Footer({ ruta, ir }) {
  const salto = (id) => () => irASeccion(id, ruta, ir);
  const va = (r) => () => ir(r);
  const PRODUCTO = [[Hammer, 'Editor', va('/editor')], [SlidersHorizontal, 'Demo en vivo', salto('demo')], [Layers, 'Recetas', salto('recetas')], [Gem, 'Planes', salto('planes')], [CircleHelp, 'Preguntas', salto('preguntas')], [Camera, 'Fotógrafos', salto('recetas')], [Store, 'Tiendas', salto('funciones')], [Printer, 'Documentos', salto('recetas')], [Share2, 'Redes sociales', salto('recetas')]];
  const EMPRESA = [[LogIn, 'Mi espacio', va('/panel')], [Hammer, 'Abrir el editor', va('/editor')], [CircleHelp, 'Contacto', salto('cierre')]];

  return (
    <footer className="relative overflow-hidden bg-ceniza pb-20 text-hueso sm:pb-0">
      <div className="absolute inset-x-0 top-0 h-1 overflow-hidden bg-brasa/30" aria-hidden="true"><span className="block h-full w-1/3 animate-luz bg-gradient-to-r from-transparent via-ambar to-transparent motion-reduce:hidden" /></div>
      <div className="trama-pixeles absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <BandaCierre />
        <AvisoCookies />
        <Aparece className="grid gap-10 border-t border-hueso/15 py-12 text-center lg:grid-cols-[1.15fr_1.4fr_0.9fr_1.3fr] lg:gap-0 lg:text-left">
          <div className="grid content-center justify-items-center gap-4 lg:pr-8">
            <Logo />
            <p className="max-w-xs text-center text-hueso/75">Editor de imágenes en el navegador. Forja tus fotos sin subirlas a ningún servidor.</p>
            <Redes tamano="md" />
          </div>
          <div className="lg:border-l lg:border-brasa/40 lg:px-8"><Titulo>Producto</Titulo>
            <ul className="grid gap-1 sm:grid-cols-2">{PRODUCTO.map(([i, t, f]) => <li key={t}><Ficha icono={i} onClick={f}>{t}</Ficha></li>)}</ul></div>
          <div className="lg:border-l lg:border-brasa/40 lg:px-8"><Titulo>PixelForge</Titulo>
            <ul className="grid gap-1">{EMPRESA.map(([i, t, f]) => <li key={t}><Ficha icono={i} onClick={f}>{t}</Ficha></li>)}</ul></div>
          <div className="lg:border-l lg:border-brasa/40 lg:pl-8"><Titulo>Hablemos</Titulo><ContactoFooter /></div>
        </Aparece>
        <div className="flex flex-col items-center justify-between gap-3 border-t border-hueso/15 py-5 text-sm text-tiza sm:flex-row">
          <p>© {new Date().getFullYear()} PixelForge. Datos, precios y perfiles de ejemplo.</p>
          <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            {[[ShieldCheck, 'Privacidad', '#/privacidad'], [FileText, 'Términos', '#/terminos'], [Cookie, 'Cookies', '#/cookies']].map(([I, t, h]) => <a key={t} href={h} className="inline-flex items-center gap-1.5 hover:text-ambar"><I className="size-4" aria-hidden="true" />{t}</a>)}
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Volver arriba" className="grid size-11 place-items-center rounded-full fondo-brasa text-white shadow-lg transition hover:-translate-y-1"><ArrowUp className="size-5" /></button>
          </nav>
        </div>
      </div>
    </footer>
  );
}
