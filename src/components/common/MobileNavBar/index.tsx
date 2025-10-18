import React from 'react';
import { AppRoutes } from '@/constants/routes';
import MobileNavButton from './MobileNavButton';

const MobileNavBar = () => {
    return (
        <nav className='bg-white py-[16px] px-[20px] flex flex-row justify-between items-center'>
            {AppRoutes.NAV_LINKS.map((link) => (
                <MobileNavButton
                    key={link.path}
                    href={link.path}
                    icon={link.icon}
                    label={link.label}
                />
            ))}
        </nav>
    );
};

export default MobileNavBar;