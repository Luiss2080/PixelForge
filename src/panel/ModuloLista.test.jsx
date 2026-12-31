import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, within, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ModuloLista from './ModuloLista';
import { proyectosConfig } from './modulos/proyectos';
import { historialConfig } from './modulos/historial';
import { _vaciarCache, escribir } from '../lib/store';
import { crearSesion } from '../lib/auth';

const filas = () => screen.getAllByRole('row').slice(1);

beforeEach(() => { localStorage.clear(); _vaciarCache(); crearSesion('admin'); });

describe('ModuloLista de proyectos', () => {
  it('muestra cifras, pestañas con conteo y la primera página de 8', () => {
    render(<ModuloLista config={proyectosConfig} />);
    expect(screen.getByRole('tab', { name: /Todos\s*12/ })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Terminado\s*6/ })).toBeInTheDocument();
    expect(filas()).toHaveLength(8);
  });

  it('«Ordenar por» reordena TODA la lista, no solo la página', async () => {
    render(<ModuloLista config={proyectosConfig} />);
    await userEvent.selectOptions(screen.getByRole('combobox', { name: /Ordenar por/ }), 'peso');
    expect(within(filas()[0]).getByText(/Escaneo de planos/)).toBeInTheDocument();
  });

  it('busca sin tildes y muestra vacío con mensaje', async () => {
    render(<ModuloLista config={proyectosConfig} />);
    await userEvent.type(screen.getByPlaceholderText(/Buscar proyectos/), 'zzzz');
    expect(screen.getByText('Nada coincide con tu búsqueda')).toBeInTheDocument();
  });

  it('crea un proyecto desde el modal y valida el CI', async () => {
    render(<ModuloLista config={proyectosConfig} />);
    await userEvent.click(screen.getByRole('button', { name: /Nuevo proyecto/ }));
    const dialogo = screen.getByRole('dialog');
    await userEvent.click(within(dialogo).getByRole('button', { name: /Crear proyecto/ }));
    expect(within(dialogo).getAllByRole('alert').length).toBeGreaterThan(0);
    const t = (n) => within(dialogo).getByLabelText(new RegExp(`^${n}`));
    await userEvent.type(t('Nombre del proyecto'), 'Fotos de la plaza 24 de Septiembre');
    await userEvent.type(t('Cliente'), 'Heladería Cuajo (de ejemplo)');
    await userEvent.type(t('CI del cliente'), '4567123 SC');
    await userEvent.type(t('Teléfono'), '70000030');
    await userEvent.click(within(dialogo).getByRole('button', { name: /Crear proyecto/ }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Todos\s*13/ })).toBeInTheDocument();
  });

  it('borra con confirmación propia, sin window.confirm', async () => {
    const confirmar = vi.spyOn(window, 'confirm');
    render(<ModuloLista config={proyectosConfig} />);
    await userEvent.click(screen.getAllByRole('button', { name: /^Borrar / })[0]);
    expect(screen.getByRole('dialog', { name: /Borrar proyecto/ })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /Sí, borrar/ }));
    expect(screen.getByRole('tab', { name: /Todos\s*11/ })).toBeInTheDocument();
    expect(confirmar).not.toHaveBeenCalled();
  });

  it('Escape cierra el modal de borrar', async () => {
    render(<ModuloLista config={proyectosConfig} />);
    await userEvent.click(screen.getAllByRole('button', { name: /^Borrar / })[0]);
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('el rol Invitado solo puede mirar', () => {
    crearSesion('invitado');
    render(<ModuloLista config={proyectosConfig} />);
    expect(screen.getByRole('button', { name: /Nuevo proyecto/ })).toBeDisabled();
    expect(screen.getAllByRole('button', { name: /^Borrar / })[0]).toBeDisabled();
    expect(screen.getAllByRole('button', { name: /^Ver / })[0]).toBeEnabled();
  });
});

describe('ModuloLista de historial', () => {
  it('no ofrece crear ni editar', () => {
    render(<ModuloLista config={historialConfig} />);
    expect(screen.queryByRole('button', { name: /Nuevo/ })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /^Editar / })).not.toBeInTheDocument();
  });
  it('lista vacía muestra estado vacío', () => {
    escribir('historial', []);
    render(<ModuloLista config={historialConfig} />);
    expect(screen.getByText(/Aún no hay actividad/)).toBeInTheDocument();
  });
});
