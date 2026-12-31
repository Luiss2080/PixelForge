import { describe, it, expect } from 'vitest';
import { cuentasRapidas, validarAcceso } from './auth';

const ENV_DEV = {
  DEV: true,
  VITE_CUENTA_ADMIN_USUARIO: 'admin@ejemplo.test', VITE_CUENTA_ADMIN_CLAVE: 'clave-ejemplo-1',
  VITE_CUENTA_INVITADO_USUARIO: 'invitado@ejemplo.test', VITE_CUENTA_INVITADO_CLAVE: 'clave-ejemplo-2',
};

describe('cuentas rápidas', () => {
  it('solo existen en desarrollo y con variables completas', () => {
    expect(cuentasRapidas(ENV_DEV).map((c) => c.rol)).toEqual(['admin', 'invitado']);
    expect(cuentasRapidas({ ...ENV_DEV, DEV: false })).toEqual([]);
  });
});

describe('validarAcceso', () => {
  it('acepta una cuenta rápida con su clave', () => {
    expect(validarAcceso('admin@ejemplo.test', 'clave-ejemplo-1', ENV_DEV)).toEqual({ rol: 'admin' });
  });
  it('rechaza la clave errónea de una cuenta rápida', () => {
    expect(validarAcceso('admin@ejemplo.test', 'otra-cosa', ENV_DEV).error).toMatch(/no coincide/);
  });
  it('crea una cuenta local de ejemplo con 6+ caracteres', () => {
    expect(validarAcceso('ana@ejemplo.test', 'abcdef', { DEV: false })).toMatchObject({ rol: 'disenador' });
  });
  it('pide datos cuando faltan', () => {
    expect(validarAcceso('', 'x', ENV_DEV).error).toMatch(/correo/);
    expect(validarAcceso('a', '', ENV_DEV).error).toMatch(/contraseña/);
    expect(validarAcceso('a', '123', ENV_DEV).error).toMatch(/6 caracteres/);
  });
});
