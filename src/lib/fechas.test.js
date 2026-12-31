import { describe, it, expect } from 'vitest';
import { formatearFecha, formatearFechaHora, hace, formatearBs, formatearPeso } from './fechas';

describe('fechas de Bolivia', () => {
  it('convierte UTC a hora de La Paz (UTC-4)', () => {
    expect(formatearFechaHora('2026-12-31T02:30:00Z')).toBe('30 dic 2026, 22:30');
  });
  it('formatea solo la fecha', () => {
    expect(formatearFecha('2026-12-30T12:00:00-04:00')).toBe('30 dic 2026');
  });
  it('da texto relativo', () => {
    const ahora = new Date('2026-12-31T12:00:00-04:00');
    expect(hace('2026-12-31T09:00:00-04:00', ahora)).toBe('hace 3 h');
    expect(hace('2026-12-30T11:00:00-04:00', ahora)).toBe('ayer');
  });
  it('mantiene Bs y el peso en una sola línea', () => {
    expect(formatearBs(1250)).toContain('\u00A0');
    expect(formatearPeso(2048)).toBe('2,0\u00A0MB');
  });
});
