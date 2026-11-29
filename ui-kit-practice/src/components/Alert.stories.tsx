import type { Meta, StoryObj } from '@storybook/react';
import { fn } from 'storybook/test';
import { Alert } from './Alert';

const meta: Meta<typeof Alert> = {
  title: 'Components/Alert',
  component: Alert,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Alert>;

// Sin onDismiss: NO aparece la "X"
export const Success: Story = {
  args: {
    title: 'Operación completada',
    type: 'success',
    description: 'Los cambios se guardaron correctamente.',
  },
};

// Con onDismiss: aparece la "X" y el clic se registra en Actions
export const Dismissable: Story = {
  args: {
    title: 'Atención',
    type: 'warning',
    description: 'Esta alerta se puede cerrar.',
    onDismiss: fn(),
  },
};

export const ErrorAlert: Story = {
  args: {
    title: 'Error',
    type: 'error',
    description: 'No se pudo completar la acción.',
    onDismiss: fn(),
  },
};