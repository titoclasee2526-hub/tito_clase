// no he podido probar los tests porque me da un error de que no encuentra el modulo @testing-library/react, 
// he intentado instalarlo pero no me deja.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi, describe, it, expect } from 'vitest';
import { UserCardDGA } from './UserCardDGA';


describe('Componente UserCardDGA', () => {
    it('debería renderizar correctamente con los props proporcionados', () => {
    const mockOnCardClick = vi.fn();
    render(<UserCardDGA nombre="Daniel" rol="admin" activo={true} onCardClick={mockOnCardClick} />);
  
    expect(screen.getByText('Daniel')).toBeInTheDocument();
    expect(screen.getByText('Rol: admin')).toBeInTheDocument();
    expect(screen.getByText('Activo: Sí')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Contactar' })).toBeInTheDocument();
  });

  it('ejecuta el callback al pulsar el botón de contacto', async () => {
    // Arrange
    const user = userEvent.setup();
    const onCardClick = vi.fn();
    render(<UserCardDGA nombre="Daniel Gonzalez Alonso 4638S" rol="user" onCardClick={onCardClick} />);
    const boton = screen.getByRole('button', { name: 'Contactar' });

    // Act
    await user.click(boton);

    // Assert
    expect(onCardClick).toHaveBeenCalledOnce();
  });


 
 


});