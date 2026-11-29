import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';
import { fn } from 'storybook/test';

const meta: Meta<typeof Button> = {
  title: 'Componentes/Button',
  component: Button,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: {
    label: 'Acción Principal',
    variant: 'primary',
    onAction: fn(),   // o onAction, según el nombre real
  },
};

export const Secondary: Story = {
  args: {
    label: 'Acción Secundaria',
    variant: 'secondary',
  },
};

export const Danger: Story = {
  args: {
    label: 'Eliminar',
    variant: 'danger',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Deshabilitado',
    disabled: true,
  },
};

export const DangerDisabled: Story = {
  args: {
    label: 'No Permitido',
    variant: 'danger',
    disabled: true,
  },
};