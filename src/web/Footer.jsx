import { Hammer, LayoutDashboard, Layers, CircleHelp, Mail, MapPin, Phone, Clock, FileText, Shield, Cookie, Gem } from 'lucide-react';
import Logo from '../components/Logo';
import Redes from '../components/Redes';
import { irASeccion } from '../lib/router';

const Titulo = ({ children }) => (
  <h3 className="mb-4 flex items-center justify-center gap-2.5 text-base font-extrabold">
    <span className="size-2 rotate-45 bg-brasa" aria-hidden="true" />{children}
  </h3>
);
const Fila = ({ icono: Icono, children }) => (
  <span className="group inline-flex items-center gap-2.5 text-hueso/80 transition group-hover:text-ambar">
    <span className="grid size-8 place-items-center rounded-lg bg-hueso/10 transition group-hover:bg-brasa group-hover:text-white"><Icono className="size-4" aria-hidden="true" /></span>{children}
  </span>
);

export default function Footer({ ruta, ir }) {
  const salto = (id) => () => irASeccion(id, ruta, ir);
  return (
    <footer className="relative overflow-hidden border-t-4 border-brasa bg-ceniza text-hueso">
      <div className="trama-pixeles absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 text-center sm:grid-cols-2 lg:grid-cols-4">
          <div className="grid justify-items-center gap-4">
            <Logo />
            <p className="max-w-xs text-hueso/75">Editor de imágenes en el navegador. Forja tus fotos sin subirlas a ningún servidor.</p>
            <Redes tamano="lg" />
          </div>
          <div>
            <Titulo>Producto</Titulo>
            <ul className="grid justify-items-center gap-3">
              <li className="group"><a href="#/editor"><Fila icono={Hammer}>Editor</Fila></a></li>
              <li className="group"><a href="#/panel"><Fila icono={LayoutDashboard}>Mi espacio</Fila></a></li>
              <li className="group"><button type="button" onClick={salto('recetas')}><Fila icono={Layers}>Recetas</Fila></button></li>
              <li className="group"><button type="button" onClick={salto('planes')}><Fila icono={Gem}>Planes</Fila></button></li>
              <li className="group"><button type="button" onClick={salto('preguntas')}><Fila icono={CircleHelp}>Preguntas</Fila></button></li>
            </ul>
          </div>
          <div>
            <Titulo>Contacto</Titulo>
            <ul className="grid justify-items-center gap-3 text-hueso/80">
              <li className="flex items-center gap-2.5"><Phone className="size-4 text-ambar" aria-hidden="true" />+591 70000000</li>
              <li className="flex items-center gap-2.5"><Mail className="size-4 text-ambar" aria-hidden="true" />hola@pixelforge.ejemplo</li>
              <li className="flex items-center gap-2.5"><MapPin className="size-4 text-ambar" aria-hidden="true" />Santa Cruz de la Sierra</li>
              <li className="flex items-center gap-2.5"><Clock className="size-4 text-ambar" aria-hidden="true" />Lun a sáb, 8:00 a 19:00</li>
            </ul>
          </div>
          <div>
            <Titulo>Legal</Titulo>
            <ul className="grid justify-items-center gap-3">
              <li className="group"><a href="#/privacidad"><Fila icono={Shield}>Privacidad</Fila></a></li>
              <li className="group"><a href="#/terminos"><Fila icono={FileText}>Términos</Fila></a></li>
              <li className="group"><a href="#/cookies"><Fila icono={Cookie}>Cookies</Fila></a></li>
            </ul>
          </div>
        </div>
        <p className="mt-12 border-t border-hueso/15 pt-6 text-center text-sm text-tiza">
          © 2026 PixelForge · Datos, precios y perfiles de redes de ejemplo.
        </p>
      </div>
    </footer>
  );
}
