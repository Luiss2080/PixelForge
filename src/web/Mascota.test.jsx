import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Mascota from './Mascota';
import { responder } from './respuestasChat';

describe('Mascota', () => {
  it('abre el chat en ventana, responde y ofrece WhatsApp', async () => {
    render(<Mascota />);
    expect(screen.getByRole('link', { name: /WhatsApp/ })).toHaveAttribute('href', expect.stringContaining('wa.me/591'));
    await userEvent.click(screen.getByRole('button', { name: /Abrir el chat/ }));
    expect(screen.getByRole('dialog', { name: /Chat con Chispa/ })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: '¿Mis fotos se suben?' }));
    expect(screen.getByText(/Tus imágenes nunca salen de tu equipo/)).toBeInTheDocument();
  });
  it('deriva a una persona cuando no entiende', () => {
    expect(responder('asdfgh')).toMatch(/WhatsApp/);
    expect(responder('¿cuánto cuesta?')).toMatch(/Bs 49/);
  });
});
