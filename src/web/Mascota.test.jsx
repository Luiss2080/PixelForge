import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Mascota from './Mascota';
import { buscarFaq, FAQ } from '../datos/faq';

afterEach(() => vi.useRealTimers());

describe('Mascota y chat', () => {
  it('muestra el botón de la mascota y el de WhatsApp', () => {
    render(<Mascota />);
    expect(screen.getByRole('button', { name: /Abrir el chat/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /WhatsApp/ })).toHaveAttribute('href', expect.stringContaining('wa.me/591'));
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
});
