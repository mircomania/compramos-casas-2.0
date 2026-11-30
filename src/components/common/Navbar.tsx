import { useLocation } from 'react-router-dom';

import { getTrackingOrigin } from '../../utils/trackingOrigin';

import logo from '../../assets/images/common/logo.svg';

import { useMediaQuery } from '../../hooks/useMediaQuery';

import { BurgerMenu } from './BurgerMenu';
import { navbarMenu } from '../utils/navbarMenu';
import { NavItems } from '../utils/NavItems';
import { SmartLink } from '../../utils/SmartLink';
import { BotonNav } from '../utils/BotonNav';

export const Navbar = () => {
    const origin = getTrackingOrigin(useLocation().pathname);
    const isMobile = useMediaQuery('(max-width: 991px)');

    return (
        <header role="banner">
            <nav className="navbar" aria-label="Barra de navegación principal">
                <SmartLink to="/" ariaLabel="Ir a inicio" dataLink={`${origin}-home-link`}>
                    <img src={logo} alt="Logotipo de Compramos Casas" className="logo-navbar" />
                </SmartLink>

                {!isMobile && (
                    <ul className="navbar-menu">
                        <li>
                            <BotonNav to="/" className="boton-nav" dataCta={`${origin}-home-btn`}>
                                Inicio
                            </BotonNav>
                        </li>

                        {navbarMenu.map((item) => (
                            <li key={item.id}>
                                <NavItems item={item} />
                            </li>
                        ))}
                    </ul>
                )}
            </nav>

            {isMobile && <BurgerMenu />}
        </header>
    );
};
