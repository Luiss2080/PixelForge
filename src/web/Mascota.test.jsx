import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Mascota from './Mascota';
import { buscarFaq, FAQ } from '../datos/faq';

beforeEach(() => { sessionStorage.clear(); localStorage.clear(); });
afterEach(() => vi.useRealTimers());

describe('Mascota y chat', () => {
  it('muestra el botón de la mascota y el de WhatsApp', () => {
    render(<Mascota />);
    expect(screen.getByRole('button', { name: /Abrir el chat/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Escribir por WhatsApp' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: '1 mensaje nuevo' })).toBeInTheDocument();
  });

  it('abre la ventana con la lista de preguntas y responde con indicador de escritura', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    render(<Mascota />);
    await userEvent.click(screen.getByRole('button', { name: /Abrir el chat/ }));
    expect(screen.getByRole('dialog', { name: /Chat con Chispa/ })).toBeInTheDocument();
    await userEvent.click(screen.getAllByRole('button', { name: FAQ[0].pregunta })[0]);
    expect(screen.getByRole('status', { name: /escribiendo/ })).toBeInTheDocument();
    await act(async () => { vi.advanceTimersByTime(800); });
    expect(screen.getByText(/Tus imágenes nunca salen de tu equipo/)).toBeInTheDocument();
  });

  it('«Siguiente pregunta» avanza y Escape cierra', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    render(<Mascota />);
    await userEvent.click(screen.getByRole('button', { name: /Abrir el chat/ }));
    await userEvent.click(screen.getAllByRole('button', { name: FAQ[0].pregunta })[0]);
    await act(async () => { vi.advanceTimersByTime(800); });
    await userEvent.click(screen.getByRole('button', { name: /Siguiente pregunta/ }));
    await act(async () => { vi.advanceTimersByTime(800); });
    expect(screen.getByText(/plan Aprendiz es gratuito/)).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('entiende texto libre y deriva a una persona si no sabe', () => {
    expect(buscarFaq('¿cuánto cuesta?').id).toBe('planes');
    expect(buscarFaq('asdfgh')).toBeNull();
  });

  it('WhatsApp deja un borrador editable y muestra cómo llega', async () => {
    const abrir = vi.spyOn(window, 'open').mockImplementation(() => null);
    render(<Mascota />);
    await userEvent.click(screen.getByRole('button', { name: 'Escribir por WhatsApp' }));
    await userEvent.click(await screen.findByRole('button', { name: /Plan Taller/ }, { timeout: 3000 }));
    expect(screen.getByText('Así llega a WhatsApp')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Abrir WhatsApp con este mensaje' }));
    expect(abrir.mock.calls[0][0]).toContain('plan%20Taller');
  });

  it('el flujo guiado recomienda una receta y el chat se puede reiniciar', async () => {
    render(<Mascota />);
    await userEvent.click(screen.getByRole('button', { name: /Abrir el chat/ }));
    await userEvent.click(screen.getByRole('tab', { name: 'Arma tu receta' }));
    for (const opcion of ['Producto', 'Impresión o archivo', 'Una foto']) await userEvent.click(screen.getByRole('button', { name: opcion }));
    expect(screen.getByLabelText(/Resumen para enviar/).value).toContain('Acero frío');
    expect(screen.getByRole('link', { name: /Ir a Editor/ })).toHaveAttribute('href', '#/editor?receta=pl-02');
    await userEvent.click(screen.getByRole('button', { name: 'Reiniciar la conversación' }));
  });
});
