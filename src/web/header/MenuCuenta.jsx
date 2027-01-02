import { User, LogIn, Hammer, LayoutDashboard, MessageCircle } from 'lucide-react';
import { whatsappUrl } from '../../lib/redes';

const fila = 'flex items-center gap-3 rounded-xl p-2.5 text-left font-bold text-hueso transition hover:translate-x-1 hover:bg-hueso/10';

/** Icono de cuenta: enlaza directo y, al pasar o enfocar, muestra sus opciones. */
export default function MenuCuenta({ sesion }) {
  const destino = sesion ? '#/panel' : '#/login';
  const etiqueta = sesion ? 'Ir a Mi espacio' : 'Iniciar sesión';
  const opciones = [[sesion ? LayoutDashboard : LogIn, sesion ? 'Mi espacio' : 'Entrar a mi espacio', destino], [Hammer, 'Editar sin cuenta', '#/editor']];
  return (
    <div className="group/cuenta relative">
      <a href={destino} aria-label={etiqueta} className="grid size-11 place-items-center rounded-full border border-hueso/20 bg-hueso/5 transition hover:border-ambar hover:text-ambar"><User className="size-5" aria-hidden="true" /></a>
      <div className="invisible absolute right-0 top-full z-50 hidden w-72 translate-y-2 pt-3 opacity-0 transition group-focus-within/cuenta:visible group-focus-within/cuenta:translate-y-0 group-focus-within/cuenta:opacity-100 group-hover/cuenta:visible group-hover/cuenta:translate-y-0 group-hover/cuenta:opacity-100 lg:block">
        <div className="rounded-2xl border border-brasa/40 bg-ceniza p-2 shadow-2xl shadow-black/70">
          <p className="px-2 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-ambar">{sesion ? `Hola, ${sesion.corto}` : 'Tu cuenta'}</p>
          {opciones.map(([Icono, texto, href]) => (
            <a key={texto} href={href} className={fila}><span className="grid size-9 place-items-center rounded-lg bg-hueso/10 text-ambar"><Icono className="size-4" aria-hidden="true" /></span>{texto}</a>
          ))}
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="mt-1 flex items-center justify-center gap-2 rounded-xl border border-dashed border-brasa/50 p-2.5 text-sm font-bold text-ambar hover:bg-brasa/10"><MessageCircle className="size-4" aria-hidden="true" />¿Solo consultar? Escríbenos</a>
        </div>
      </div>
    </div>
  );
}
