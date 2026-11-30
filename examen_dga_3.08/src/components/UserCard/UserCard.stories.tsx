import type {Meta, StoryObj} from '@storybook/react-vite';
import {UserCardDGA} from './UserCardDGA';
import {fn} from 'storybook/test';

const meta: Meta<typeof UserCardDGA> = {
    title: 'components/UserCardDGA',
    component: UserCardDGA,
    tags: ['autodocs'],
}

export default meta;
type Story = StoryObj<typeof UserCardDGA>;

export const Primary: Story = {
    args: {
        nombre: 'Daniel Gonzalez Alonso 4638S',
        rol: 'admin',
        activo: true,
        onCardClick: fn(),
    },
};

export const Secondary: Story = {
    args: {
        nombre: 'Daniel',
        rol: 'user',
        activo: false,
        onCardClick: fn(),
    },
};
