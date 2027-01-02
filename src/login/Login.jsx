import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, LogIn, ArrowLeft, ShieldCheck, UserCog, PencilRuler, Eye as Ojo } from 'lucide-react';
import Logo from '../components/Logo';
import Redes from '../components/Redes';
import Chispas from '../components/Chispas';
import Boton from '../components/Boton';
import Escena from './Escena';
import { CaraChispa } from '../web/CaraChispa';
import { ROLES, cuentasRapidas, validarAcceso, crearSesion } from '../lib/auth';
import { agregarHistorial } from '../lib/store';
import { HISTORIAL } from '../datos/historial';

const ICONOS_ROL = { admin: UserCog, disenador: PencilRuler, invitado: Ojo };
const campo = 'w-full rounded-xl border border-carbon/20 bg-white py-3 pl-11 pr-4 text-base text-carbon placeholder:text-carbon/50 focus:border-brasa focus:outline-none focus:ring-2 focus:ring-brasa/30';

export default function Login({ ir }) {
  const [usuario, setUsuario] = useState('');
  const [clave, setClave] = useState('');
  const [ver, setVer] = useState(false);
  const [error, setError] = useState('');
  const rapidas = cuentasRapidas();

  const entrar = (rol, nombre) => {
    const s = crearSesion(rol, nombre);
    agregarHistorial(HISTORIAL, { tipo: 'sesion', proyecto: 'Cuenta', detalle: 'Inició sesión desde Santa Cruz de la Sierra.', usuario: s.corto });
    ir('/panel');
  };

  const enviar = (e) => {
    e.preventDefault();
    const r = validarAcceso(usuario, clave);
    if (r.error) return setError(r.error);
    entrar(r.rol, r.usuarioNuevo);
  };

  return (
    <main className="relative isolate grid min-h-screen content-center items-center gap-10 overflow-hidden bg-carbon px-4 py-10 lg:grid-cols-[1.1fr_1fr] lg:px-10">
      <div className="trama-pixeles absolute inset-0 -z-10" aria-hidden="true" />
      <div className="absolute left-1/2 top-1/3 -z-10 size-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brasa/30 blur-[140px]" aria-hidden="true" />
      <div className="absolute -bottom-40 -right-20 -z-10 size-[28rem] rounded-full bg-acero/25 blur-[120px]" aria-hidden="true" />
      <Chispas cantidad={20} className="-z-10" />
      <Escena />
      <section className="relative mx-auto mt-8 w-full max-w-md animate-subir lg:order-last rounded-3xl bg-hueso p-7 text-center text-carbon shadow-2xl shadow-black/60 ring-1 ring-ambar/40 sm:p-9">
        <span aria-hidden="true" className="absolute -top-10 left-1/2 grid size-20 -translate-x-1/2 place-items-center rounded-full bg-carbon ring-4 ring-brasa"><CaraChispa className="size-14 animate-flotar" /></span>
        <a href="#/" className="mt-5 inline-block" aria-label="Volver al inicio"><Logo claro /></a>
        <h1 className="mt-5 text-3xl font-extrabold">Entra a <span className="text-ascua">tu espacio</span></h1>
        <p className="mt-1 text-carbon/70">Proyectos, recetas e historial en un solo lugar.</p>

        {rapidas.length > 0 && (
          <div className="mt-6" role="group" aria-label="Acceso rápido por rol (solo desarrollo)">
            <p className="text-xs font-extrabold uppercase tracking-wider text-carbon/60">Acceso rápido · solo desarrollo</p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {rapidas.map((c) => {
                const Icono = ICONOS_ROL[c.rol];
                return (
                  <button key={c.rol} type="button" onClick={() => entrar(c.rol)} className="grid min-h-16 justify-items-center gap-1 rounded-xl border border-carbon/15 bg-white px-1 py-2 text-xs font-bold transition hover:-translate-y-0.5 hover:border-brasa hover:bg-brasa/10">
                    <Icono className="size-5 text-ascua" aria-hidden="true" />{ROLES[c.rol].etiqueta}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <form onSubmit={enviar} className="mt-6 grid gap-4 text-left" noValidate>
          <label className="grid gap-1.5 text-sm font-bold">Correo o usuario
            <span className="relative block"><Mail className="absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-carbon/50" aria-hidden="true" />
              <input className={campo} autoComplete="username" value={usuario} onChange={(e) => setUsuario(e.target.value)} placeholder="tucorreo@ejemplo.com" /></span>
          </label>
          <label className="grid gap-1.5 text-sm font-bold">Contraseña
            <span className="relative block"><Lock className="absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-carbon/50" aria-hidden="true" />
              <input className={`${campo} pr-12`} type={ver ? 'text' : 'password'} autoComplete="current-password" value={clave} onChange={(e) => setClave(e.target.value)} placeholder="Mínimo 6 caracteres" />
              <button type="button" onClick={() => setVer(!ver)} aria-label={ver ? 'Ocultar contraseña' : 'Mostrar contraseña'} className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full text-carbon/60 hover:bg-carbon/10">
                {ver ? <EyeOff className="size-5" /> : <Eye className="size-5" />}</button></span>
          </label>
          {error && <p role="alert" className="rounded-xl bg-red-100 px-4 py-2.5 text-center text-sm font-semibold text-red-800">{error}</p>}
          <Boton type="submit" icono={LogIn} className="w-full">Entrar</Boton>
        </form>

        <p className="mt-4 flex items-start justify-center gap-2 text-xs text-carbon/70"><ShieldCheck className="mt-0.5 size-4 shrink-0 text-ascua" aria-hidden="true" />
          Cuenta local de ejemplo: cualquier correo con una clave de 6+ caracteres crea una sesión que vive solo en este navegador.</p>
        <div className="mt-5 border-t border-carbon/10 pt-5">
          <Redes tono="claro" />
          <a href="#/" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-ascua hover:underline"><ArrowLeft className="size-4" aria-hidden="true" />Volver a la web</a>
        </div>
      </section>
    </main>
  );
}
