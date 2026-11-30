import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import EquipoItem from './EquipoItemDGA'; // ajusta al nombre real

describe('Componente EquipoItem', () => {
  const equipoMock = {
    id: '123',
    nombre: 'Monitor Dell',
    estado: 'operativo' as const,
    enReparacion: false,
  };

  it('renderiza correctamente el nombre y el estado del equipo', () => {
    render(
      <EquipoItem
        equipo={equipoMock}
        onEliminar={() => {}}
        onToggleReparacion={() => {}}
      />,
    );

    expect(screen.getByText(/Monitor Dell/i)).toBeInTheDocument();
    expect(screen.getByText(/operativo/i)).toBeInTheDocument();
  });

  it('llama a la función onEliminar al hacer clic en el botón Eliminar', async () => {
    const user = userEvent.setup();
    const mockOnEliminar = vi.fn();

    render(
      <EquipoItem
        equipo={equipoMock}
        onEliminar={mockOnEliminar}
        onToggleReparacion={() => {}}
      />,
    );

    await user.click(screen.getByRole('button', { name: /eliminar/i }));

    expect(mockOnEliminar).toHaveBeenCalledOnce();
    expect(mockOnEliminar).toHaveBeenCalledWith('123');
  });
});