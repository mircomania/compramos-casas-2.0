import type { MouseEvent } from 'react';
import { useLocation } from 'react-router-dom';

import { getTrackingOrigin } from '../../utils/trackingOrigin';

import { useNavActions } from '../../hooks/useNavActions';

import { SmartLink } from '../../utils/SmartLink';

import type { NavItem } from '../../types/navigation';

interface NavItemsProps {
    item: NavItem;
    onAfterNavigate?: () => void;
}

export const NavItems = ({ item, onAfterNavigate }: NavItemsProps) => {
    const { handleNavigation, isAnchorActive } = useNavActions();
    const origin = getTrackingOrigin(useLocation().pathname);
    const dataLink = `${origin}-${item.id}-link`;

    const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
        handleNavigation(e, item);
        if (e.defaultPrevented) onAfterNavigate?.();
    };

    const commonProps = {
        title: item.title,
        onClick: handleClick,
    };

    if (item.type === 'anchor') {
        return (
            <a
                href={`/${item.to}`}
                className={isAnchorActive(item) ? 'active' : ''}
                aria-current={isAnchorActive(item) ? 'location' : undefined}
                data-link={dataLink}
                {...commonProps}
            >
                {item.label}
            </a>
        );
    }

    return (
        <SmartLink to={item.to} dataLink={dataLink} {...commonProps}>
            {item.label}
        </SmartLink>
    );
};
