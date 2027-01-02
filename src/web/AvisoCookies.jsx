import { useState } from 'react';
import { Cookie } from 'lucide-react';

const CLAVE = 'pf.cookies';
const aceptado = () => { try { return window.localStorage.getItem(CLAVE) === '1'; } catch { return false; } };

/** Aviso breve: el sitio solo usa almacenamiento local. Queda en el flujo del pie, sin tapar nada. */
export default function AvisoCookies() {
  const [oculto, setOculto] = useState(aceptado);
  if (oculto) return null;
  const aceptar = () => { try { window.localStorage.setItem(CLAVE, '1'); } catch { /* sin almacenamiento */ } setOculto(true); };
  return (
    <div role="region" aria-label="Aviso de cookies" className="mb-6 flex flex-col items-center gap-3 rounded-3xl border border-ambar/40 bg-carbon p-4 text-center text-sm sm:flex-row sm:text-left">
      <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-ambar text-carbon"><Cookie className="size-5 animate-bambolear" aria-hidden="true" /></span>
      <p className="flex-1 text-hueso/80">No usamos cookies de rastreo: solo guardamos tus datos en este navegador. <a href="#/cookies" className="font-bold text-ambar underline">Saber más</a></p>
      <button type="button" onClick={aceptar} className="min-h-11 rounded-full fondo-brasa px-6 font-extrabold text-white">Entendido</button>
    </div>
  );
}
