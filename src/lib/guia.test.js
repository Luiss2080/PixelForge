import { describe, it, expect } from 'vitest';
import { recomendar, resumenGuia } from './guia';
import { PLANTILLAS } from '../datos/plantillas';

const base = { tema: 'Producto', destino: 'Impresión o archivo', cantidad: 'Una foto' };

describe('guía de recetas', () => {
  it('elige la receta activa más usada de la categoría', () => {
    const r = recomendar(base, PLANTILLAS);
    expect(r.receta.nombre).toBe('Acero frío');
    expect(r.herramienta.href).toBe('#/editor?receta=pl-02');
  });
  it('propone lote para varias fotos y formatos para redes', () => {
    expect(recomendar({ ...base, cantidad: 'De 2 a 20' }, PLANTILLAS).herramienta.nombre).toBe('Lote de forja');
    expect(recomendar({ ...base, destino: 'Redes sociales' }, PLANTILLAS).herramienta.nombre).toBe('Kit de formatos');
  });
  it('el resumen recoge las respuestas y aguanta sin recetas', () => {
    expect(resumenGuia(base, recomendar(base, []))).toContain('por definir');
  });
});
