import { describe, it, expect } from 'vitest';
import { tamanoTrabajo, validarArchivo, LADO_MAXIMO } from './render';

describe('render', () => {
  it('reduce imágenes enormes y conserva la proporción', () => {
    const { w, h } = tamanoTrabajo(4800, 3200);
    expect(w).toBe(LADO_MAXIMO);
    expect(h).toBe(1600);
  });
  it('intercambia ancho y alto al rotar 90°', () => {
    expect(tamanoTrabajo(2000, 1000, 90)).toEqual({ w: 1000, h: 2000 });
  });
  it('valida tipo y peso del archivo', () => {
    expect(validarArchivo({ type: 'image/gif', size: 10 })).toMatch(/Formato/);
    expect(validarArchivo({ type: 'image/png', size: 30 * 1024 * 1024 })).toMatch(/25 MB/);
    expect(validarArchivo({ type: 'image/webp', size: 1000 })).toBeNull();
  });
});
