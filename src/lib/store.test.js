import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useColeccion, _vaciarCache } from './store';

beforeEach(() => { localStorage.clear(); _vaciarCache(); });

describe('useColeccion', () => {
  it('parte de la semilla y persiste altas, cambios y bajas', () => {
    const { result } = renderHook(() => useColeccion('prueba', [{ id: 'a', n: 1 }]));
    expect(result.current.items).toHaveLength(1);
    act(() => { result.current.crear({ n: 2 }); });
    expect(result.current.items).toHaveLength(2);
    act(() => { result.current.actualizar('a', { n: 9 }); });
    expect(result.current.items.find((x) => x.id === 'a').n).toBe(9);
    act(() => { result.current.borrar('a'); });
    expect(result.current.items).toHaveLength(1);
    expect(JSON.parse(localStorage.getItem('pf.prueba'))).toHaveLength(1);
  });
});
