import type { NavItem } from '../../types/navigation';

export const footerMenu: NavItem[] = [
    {
        id: 'privacidad',
        to: '/politica-privacidad',
        label: 'Aviso de Privacidad',
        title: 'Conoce la politica de privacidad',
        type: 'route',
    },
    {
        id: 'terminos',
        to: '/terminos-servicios',
        label: 'Términos y Condiciones',
        title: 'Conoce los terminos y servicios',
        type: 'route',
    },
];
