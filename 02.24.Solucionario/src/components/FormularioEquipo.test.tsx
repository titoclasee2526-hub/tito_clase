import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {describe, it, expect, vi} from 'vitest';
import FormularioEquipo from './FormularioEquipoDGA'; // ajusta al nombre real

describe('Componente FormularioEquipo', () => {
    it('renderiza el input, el select y el botón de envío', () => {
        render(<FormularioEquipo onNuevoEquipo={() => {}} />);

        expect(screen.getByPlaceholderText(/Nombre o descripción del equipo/i)).toBeInTheDocument();
        expect(screen.getByRole('combobox')).toBeInTheDocument();
        expect(screen.getByRole('button', {name: /Añadir Equipo/i})).toBeInTheDocument();
    });

    it('muestra un mensaje de error si el nombre del equipo está vacío al enviar', async () => {
        const user = userEvent.setup();
        render(<FormularioEquipo onNuevoEquipo={() => {}} />);
        await user.click(screen.getByRole('button', {name: /Añadir Equipo/i}));

        expect(screen.getByText(/El nombre del equipo no puede estar vacío/i)).toBeInTheDocument();
    });

    it('flujo completo: crea un equipo y no muestra error',async ()  => {
        const user = userEvent.setup();
        const mockOnNuevoEquipo = vi.fn();
        render(<FormularioEquipo onNuevoEquipo={mockOnNuevoEquipo} />);
        await user.type(screen.getByPlaceholderText(/Nombre o descripción del equipo/i), 'Impresora HP');
        await user.selectOptions(screen.getByRole('combobox'), 'averiado');
        await user.click(screen.getByRole('button', {name: /Añadir Equipo/i}));

        expect(mockOnNuevoEquipo).toHaveBeenCalledOnce();
        expect(screen.queryByText(/vacío/i)).not.toBeInTheDocument();
    });
});