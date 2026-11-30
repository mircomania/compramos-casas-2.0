import { useLocation } from 'react-router-dom';

import { getTrackingOrigin } from '../../utils/trackingOrigin';

import { SmartLink } from '../../utils/SmartLink';
import { NavItems } from '../utils/NavItems';

import { footerMenu } from '../utils/footerMenu';

import logo from '../../assets/images/common/logo.svg';

export function Footer() {
    const origin = getTrackingOrigin(useLocation().pathname);
    return (
        <footer className="footer">
            <SmartLink to="/" ariaLabel="Ir a la página de inicio" dataLink={`${origin}-home-link`}>
                <img src={logo} alt="Logotipo de Compramos Casas en el pie de página" loading="lazy" decoding="async" />
            </SmartLink>

            <div className="footer-contenido">
                <p>
                    © 2026 CompramosCasas.com.mx - Todos los derechos reservados. <br />
                    Plataforma inmobiliaria autorizada.
                </p>

                <ul>
                    {footerMenu.map((item) => (
                        <li key={item.id}>
                            <NavItems item={item} />
                        </li>
                    ))}
                </ul>
            </div>
        </footer>
    );
}
