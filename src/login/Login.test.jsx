import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Login from './Login';
import { _vaciarCache } from '../lib/store';

beforeEach(() => { localStorage.clear(); _vaciarCache(); });

describe('Login', () => {
  it('muestra las cinco redes y la nota de cuenta de ejemplo', () => {
    render(<Login ir={() => {}} />);
    ['TikTok', 'WhatsApp', 'Instagram', 'Facebook', 'X'].forEach((n) => expect(screen.getByLabelText(new RegExp(`^${n}:`))).toBeInTheDocument());
    expect(screen.getByText(/Cuenta local de ejemplo/)).toBeInTheDocument();
  });
  it('avisa si faltan datos o la clave es corta', async () => {
    render(<Login ir={() => {}} />);
    await userEvent.click(screen.getByRole('button', { name: 'Entrar' }));
    expect(screen.getByRole('alert')).toHaveTextContent(/correo/);
    await userEvent.type(screen.getByLabelText(/Correo o usuario/), 'ana@ejemplo.test');
    await userEvent.type(screen.getByLabelText(/^Contraseña/), '123');
    await userEvent.click(screen.getByRole('button', { name: 'Entrar' }));
    expect(screen.getByRole('alert')).toHaveTextContent(/6 caracteres/);
  });
  it('crea la sesión local y va al panel', async () => {
    const ir = vi.fn();
    render(<Login ir={ir} />);
    await userEvent.type(screen.getByLabelText(/Correo o usuario/), 'ana@ejemplo.test');
    await userEvent.type(screen.getByLabelText(/^Contraseña/), 'abcdef');
    await userEvent.click(screen.getByRole('button', { name: 'Entrar' }));
    expect(ir).toHaveBeenCalledWith('/panel');
    expect(JSON.parse(localStorage.getItem('pf.sesion')).rol).toBe('disenador');
  });
});
