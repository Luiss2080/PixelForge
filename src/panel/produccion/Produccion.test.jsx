import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Lote from './Lote';
import Formatos from './Formatos';
import { _vaciarCache, leerValor } from '../../lib/store';
import { crearSesion } from '../../lib/auth';

beforeEach(() => { localStorage.clear(); _vaciarCache(); crearSesion('admin'); });

describe('Lote de forja', () => {
  it('forja la tanda, la guarda, suma usos a la receta y la anota en el historial', async () => {
    const procesar = vi.fn().mockResolvedValue();
    render(<Lote procesar={procesar} />);
    await userEvent.click(screen.getByRole('button', { name: 'Probar con muestras' }));
    await userEvent.click(screen.getByRole('button', { name: 'Brasa cálida' }));
    await userEvent.click(screen.getByRole('button', { name: 'Forjar y descargar' }));
    expect(await screen.findByText(/forjadas y descargadas/)).toBeInTheDocument();
    expect(procesar).toHaveBeenCalledTimes(2);
    expect(procesar.mock.calls[0][3]).toBe('01-atardecer-en-la-llanura-brasa-calida.jpg');
    expect(leerValor('lotes', [])[0]).toMatchObject({ cantidad: 2, receta: 'Brasa cálida' });
    expect(leerValor('plantillas', []).find((p) => p.id === 'pl-01').usos).toBe(44);
    expect(leerValor('historial', [])[0].detalle).toMatch(/Brasa cálida/);
  });
  it('si falla no registra el lote', async () => {
    render(<Lote procesar={vi.fn().mockRejectedValue(new Error('No se pudo abrir la imagen.'))} />);
    await userEvent.click(screen.getByRole('button', { name: 'Probar con muestras' }));
    await userEvent.click(screen.getByRole('button', { name: 'Forjar y descargar' }));
    expect(await screen.findByText(/No se pudo abrir/)).toBeInTheDocument();
    expect(leerValor('lotes', [])).toHaveLength(0);
  });
  it('el invitado no puede descargar', async () => {
    crearSesion('invitado');
    render(<Lote procesar={vi.fn()} />);
    await userEvent.click(screen.getByRole('button', { name: 'Probar con muestras' }));
    expect(screen.getByRole('button', { name: 'Forjar y descargar' })).toBeDisabled();
  });
});

describe('Kit de formatos', () => {
  it('genera los cinco formatos con el sello guardado', async () => {
    const generar = vi.fn().mockResolvedValue();
    render(<Formatos generar={generar} />);
    const sello = screen.getByLabelText('Texto del sello');
    await userEvent.clear(sello);
    await userEvent.type(sello, 'Dulces La Pascana');
    await userEvent.click(screen.getByRole('button', { name: 'Descargar los 5' }));
    expect(await screen.findByText(/descargaste 5 formatos/)).toBeInTheDocument();
    expect(generar.mock.calls[0][2]).toHaveLength(5);
    expect(generar.mock.calls[0][3].sello).toBe('Dulces La Pascana');
    expect(leerValor('sello', {}).texto).toBe('Dulces La Pascana');
  });
});
