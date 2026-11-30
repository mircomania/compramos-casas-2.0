export function getTrackingOrigin(pathname: string) {
    switch (pathname.replace(/\/+$/, '').toLowerCase()) {
        case '':
            return 'home';
        case '/politica-privacidad':
            return 'privacidad';
        case '/terminos-servicios':
            return 'terminos';
        case '/seguridad-notarial':
            return 'seguridad-notarial';
        default:
            return 'error';
    }
}
