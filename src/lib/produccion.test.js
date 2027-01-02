import { describe, it, expect } from 'vitest';
import { agregarArchivos, nombreSalida, resumenLotes, LIMITE_LOTE } from './lote';
import { recorteCubrir, posicionSello, FORMATOS_RED } from './formatos';
import { serieDiaria, porcentaje } from './series';

const archivo = (name, size = 100, type = 'image/png') => ({ name, size, type });

describe('lote de forja', () => {
  it('rechaza formatos no admitidos y repetidos', () => {
    const { lista, errores } = agregarArchivos([], [archivo('a.png'), archivo('a.png'), archivo('b.gif', 5, 'image/gif')]);
    expect(lista).toHaveLength(1);
    expect(errores).toHaveLength(2);
  });
  it('no pasa del límite', () => {
    const muchos = Array.from({ length: LIMITE_LOTE + 3 }, (_, i) => archivo(`f${i}.png`, i + 1));
    expect(agregarArchivos([], muchos).lista).toHaveLength(LIMITE_LOTE);
  });
  it('nombra las salidas sin tildes ni espacios', () => {
    expect(nombreSalida('Año Nuevo', 'Brasa cálida', 'jpg', 0)).toBe('01-ano-nuevo-brasa-calida.jpg');
  });
  it('resume fotos y minutos ahorrados', () => {
    expect(resumenLotes([{ cantidad: 4 }, { cantidad: 6 }])).toEqual({ lotes: 2, fotos: 10, minutos: 30 });
  });
});

describe('kit de formatos', () => {
  it('recorta sin deformar y respeta el foco', () => {
    expect(recorteCubrir(2000, 1000, 1000, 1000)).toEqual({ x: 500, y: 0, w: 1000, h: 1000 });
    expect(recorteCubrir(2000, 1000, 1000, 1000, 'derecha').x).toBe(1000);
  });
  it('todos los formatos mantienen su proporción en el recorte', () => {
    FORMATOS_RED.forEach((f) => {
      const r = recorteCubrir(1600, 1200, f.w, f.h);
      expect(r.w / r.h).toBeCloseTo(f.w / f.h, 5);
    });
  });
  it('ubica el sello en la esquina elegida', () => {
    expect(posicionSello(1000, 1000, 'arriba-izquierda')).toMatchObject({ x: 40, y: 40, alinear: 'left', base: 'top' });
    expect(posicionSello(1000, 1000)).toMatchObject({ x: 960, y: 960, alinear: 'right' });
  });
});

describe('series', () => {
  it('cuenta por día desde el más reciente', () => {
    const items = [{ f: '2026-12-30T10:00:00Z' }, { f: '2026-12-30T09:00:00Z' }, { f: '2026-12-28T09:00:00Z' }];
    expect(serieDiaria(items, 'f', 3)).toEqual([1, 0, 2]);
    expect(serieDiaria([], 'f', 3)).toEqual([0, 0, 0]);
    expect(porcentaje(1, 3)).toBe(33);
    expect(porcentaje(1, 0)).toBe(0);
  });
});
