import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useEditor } from './useEditor';

describe('useEditor', () => {
  it('agrupa un arrastre de deslizador en un solo paso', () => {
    const { result } = renderHook(() => useEditor());
    act(() => { result.current.cambiar({ ajustes: { brillo: 110 } }); });
    act(() => { result.current.cambiar({ ajustes: { brillo: 120 } }); });
    act(() => { result.current.confirmar(); });
    expect(result.current.pasos).toBe(1);
    expect(result.current.estado.ajustes.brillo).toBe(120);
  });
  it('deshace y rehace', () => {
    const { result } = renderHook(() => useEditor());
    act(() => { result.current.aplicar({ filtro: 'sepia' }); });
    act(() => { result.current.deshacer(); });
    expect(result.current.estado.filtro).toBe('ninguno');
    expect(result.current.puedeRehacer).toBe(true);
    act(() => { result.current.rehacer(); });
    expect(result.current.estado.filtro).toBe('sepia');
  });
  it('un cambio nuevo borra el futuro', () => {
    const { result } = renderHook(() => useEditor());
    act(() => { result.current.aplicar({ filtro: 'gris' }); });
    act(() => { result.current.deshacer(); });
    act(() => { result.current.aplicar({ rotacion: 90 }); });
    expect(result.current.puedeRehacer).toBe(false);
  });
});
