import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Trash2 } from 'lucide-react';
import Modal from './Modal';

describe('Modal', () => {
  it('Escape cierra solo el modal de encima', () => {
    const cerrarA = vi.fn();
    const cerrarB = vi.fn();
    render(<><Modal titulo="Uno" icono={Trash2} onClose={cerrarA}>A</Modal><Modal titulo="Dos" icono={Trash2} onClose={cerrarB}>B</Modal></>);
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(cerrarB).toHaveBeenCalledTimes(1);
    expect(cerrarA).not.toHaveBeenCalled();
  });
  it('muestra el panel de color con el título y el contenido al lado', () => {
    render(<Modal titulo="Borrar proyecto" subtitulo="Sin vuelta atrás" icono={Trash2} lateral={<p>Dato real</p>} onClose={() => {}}>Contenido</Modal>);
    expect(screen.getByRole('dialog', { name: 'Borrar proyecto' })).toBeInTheDocument();
    expect(screen.getByText('Dato real')).toBeInTheDocument();
    expect(screen.getByText('Contenido')).toBeInTheDocument();
  });
});
