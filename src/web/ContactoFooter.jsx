import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Copy, Check } from 'lucide-react';
import { atendiendoAhora } from '../lib/fechas';

const Ficha = ({ icono: Icono, children }) => (
  <li className="flex items-center gap-3 text-left">
    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-hueso/10 text-ambar"><Icono className="size-5" aria-hidden="true" /></span>
    <span className="min-w-0">{children}</span>
  </li>
);

const DIRECCION = 'Av. San Martín y 2.º Anillo, Equipetrol, Santa Cruz de la Sierra';

/** Columna de contacto con botón de copiar y la insignia «Atendiendo ahora» en hora de Bolivia. */
export default function ContactoFooter() {
  const [copiado, setCopiado] = useState(false);
  const abierto = atendiendoAhora();
  const copiar = async () => {
    try { await navigator.clipboard.writeText('hola@pixelforge.ejemplo'); } catch { /* sin permiso */ }
    setCopiado(true); setTimeout(() => setCopiado(false), 2000);
  };
  return (
    <ul className="grid gap-3.5">
      <Ficha icono={Phone}><a href="tel:+59170000000" className="font-extrabold hover:text-ambar">+591 70000000</a></Ficha>
      <Ficha icono={Mail}>
        <span className="flex items-center gap-2 whitespace-nowrap text-sm">hola@pixelforge.ejemplo
          <button type="button" onClick={copiar} aria-label="Copiar el correo" className="grid size-7 shrink-0 place-items-center rounded-md bg-hueso/10 hover:bg-brasa">{copiado ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}</button></span>
        {copiado && <span role="status" className="text-xs font-bold text-ambar">Correo copiado</span>}
      </Ficha>
      <Ficha icono={MapPin}>
        <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(DIRECCION)}`} target="_blank" rel="noopener noreferrer" className="underline decoration-brasa/50 underline-offset-4 hover:text-ambar">{DIRECCION}</a> <span className="text-xs text-tiza">(dirección de ejemplo)</span>
      </Ficha>
      <Ficha icono={Clock}>
        <span className="block">Lun a sáb · 8:00 a 19:00</span>
        <span className={`mt-0.5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-extrabold ${abierto ? 'bg-emerald-400/15 text-emerald-300' : 'bg-hueso/10 text-tiza'}`}>
          <span className={`size-2 rounded-full ${abierto ? 'animate-latir bg-emerald-400' : 'bg-tiza'}`} aria-hidden="true" />{abierto ? 'Atendiendo ahora' : 'Fuera de horario'}
        </span>
      </Ficha>
    </ul>
  );
}
