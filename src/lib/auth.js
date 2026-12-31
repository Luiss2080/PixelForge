import { escribir, useValor } from './store';

// Cuentas locales de ejemplo. Los datos viven solo en este navegador.
export const ROLES = {
  admin: { etiqueta: 'Administradora', descripcion: 'Todo el taller', puedeEditar: true, puedeBorrar: true },
  disenador: { etiqueta: 'Diseñador', descripcion: 'Edita y exporta', puedeEditar: true, puedeBorrar: false },
  invitado: { etiqueta: 'Invitado', descripcion: 'Solo mira', puedeEditar: false, puedeBorrar: false },
};

const PERSONAS = {
  admin: { nombre: 'Mariana Roca Justiniano', corto: 'Mariana Roca' },
  disenador: { nombre: 'Diego Parada Suárez', corto: 'Diego Parada' },
  invitado: { nombre: 'Invitado de ejemplo', corto: 'Invitado' },
};

/** Cuentas de acceso rápido: salen de variables de entorno y solo existen en desarrollo. */
export function cuentasRapidas(env = import.meta.env) {
  if (!env.DEV) return [];
  return Object.keys(ROLES)
    .map((rol) => {
      const R = rol.toUpperCase();
      return { rol, usuario: env[`VITE_CUENTA_${R}_USUARIO`], clave: env[`VITE_CUENTA_${R}_CLAVE`] };
    })
    .filter((c) => c.usuario && c.clave);
}

/** Valida credenciales: cuenta rápida (desarrollo) o cuenta local de ejemplo (clave de 6+ caracteres). */
export function validarAcceso(usuario, clave, env = import.meta.env) {
  const u = (usuario ?? '').trim();
  if (!u) return { error: 'Escribe tu correo o usuario.' };
  if (!clave) return { error: 'Escribe tu contraseña.' };
  const rapida = cuentasRapidas(env).find((c) => c.usuario === u);
  if (rapida) {
    return rapida.clave === clave ? { rol: rapida.rol } : { error: 'La contraseña no coincide con esa cuenta.' };
  }
  if (clave.length < 6) return { error: 'La contraseña debe tener al menos 6 caracteres.' };
  return { rol: 'disenador', usuarioNuevo: u };
}

export function crearSesion(rol, usuario) {
  const persona = PERSONAS[rol] ?? PERSONAS.invitado;
  const sesion = { rol, usuario: usuario ?? persona.corto, nombre: persona.nombre, corto: persona.corto, desde: new Date().toISOString() };
  escribir('sesion', sesion);
  return sesion;
}

export function cerrarSesion() { escribir('sesion', null); }

export function useSesion() {
  const [sesion] = useValor('sesion', null);
  const permisos = ROLES[sesion?.rol] ?? { puedeEditar: false, puedeBorrar: false };
  return { sesion, permisos };
}
