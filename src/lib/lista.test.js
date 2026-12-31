import { describe, it, expect } from 'vitest';
import { filtrarYOrdenar, contarPor, paginar, porTexto, porNumeroDesc } from './lista';

const DATOS = [
  { n: 'Árbol', e: 'a', v: 3 }, { n: 'Zorro', e: 'b', v: 9 }, { n: 'Mango', e: 'a', v: 5 }, { n: 'Café', e: 'b', v: 1 },
];

describe('lista', () => {
  it('busca sin importar tildes ni mayúsculas', () => {
    expect(filtrarYOrdenar(DATOS, { busqueda: 'arbol', buscar: (x) => x.n })).toHaveLength(1);
    expect(filtrarYOrdenar(DATOS, { busqueda: 'CAFE', buscar: (x) => x.n })).toHaveLength(1);
  });
  it('ordena TODA la lista antes de paginar', () => {
    const lista = filtrarYOrdenar(DATOS, { orden: porNumeroDesc('v') });
    expect(lista.map((x) => x.v)).toEqual([9, 5, 3, 1]);
    expect(paginar(lista, 2, 3).filas.map((x) => x.v)).toEqual([1]);
  });
  it('ordena alfabéticamente respetando la ñ y las tildes', () => {
    expect(filtrarYOrdenar(DATOS, { orden: porTexto('n') }).map((x) => x.n)).toEqual(['Árbol', 'Café', 'Mango', 'Zorro']);
  });
  it('combina pestaña y filtros', () => {
    expect(filtrarYOrdenar(DATOS, { pestana: { campo: 'e', valor: 'a' }, filtros: { v: '5' } })).toHaveLength(1);
  });
  it('cuenta por valor para las pestañas', () => {
    expect(contarPor(DATOS, 'e')).toEqual({ todos: 4, a: 2, b: 2 });
  });
  it('pagina con límites seguros', () => {
    const p = paginar(DATOS, 99, 3);
    expect(p).toMatchObject({ pagina: 2, paginas: 2, desde: 4, hasta: 4 });
    expect(paginar([], 1, 8)).toMatchObject({ desde: 0, hasta: 0, paginas: 1 });
  });
});
