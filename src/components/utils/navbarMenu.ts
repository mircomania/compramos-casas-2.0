import type { NavItem } from '../../types/navigation';

export const navbarMenu: NavItem[] = [
    {
        id: 'funciona',
        to: '#funciona',
        label: '¿Cómo funciona?',
        title: 'Conoce como funciona',
        type: 'anchor',
    },
    {
        id: 'tipos',
        to: '#tipos',
        label: 'Tipos de Casas',
        title: 'Descubre los tipos de casas',
        type: 'anchor',
    },
    {
        id: 'testimonios',
        to: '#testimonios',
        label: 'Testimonios',
        title: 'Revisa los testimonios de Compramos Casas',
        type: 'anchor',
    },
    {
        id: 'preguntas',
        to: '#preguntas',
        label: 'Preguntas',
        title: 'Revisa las preguntas frecuentes',
        type: 'anchor',
    },
    {
        id: 'oficinas',
        to: '#oficinas',
        label: 'Oficinas',
        title: 'Revisa la ubicación de nuestras oficinas',
        type: 'anchor',
    },
];
