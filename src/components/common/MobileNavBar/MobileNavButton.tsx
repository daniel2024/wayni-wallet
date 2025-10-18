"use client";
import Link from 'next/link';
import React from 'react';
import { usePathname } from 'next/navigation';
import Icon from '../Icon'

interface MobileNavButtonProps {
  href: string;
  icon: string;
  label: string;
}

const MobileNavButton: React.FC<MobileNavButtonProps> = ({ href, icon, label }) => {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link href={href} passHref>
      <button
        type="button"
        className={`flex flex-col items-center bg-transparent border-none outline-none cursor-pointer px-2 py-1 rounded-md transition-colors`}
      >
        <Icon icon={icon} size={'25px'}/>
        <span className={`${isActive ? 'text-violet' : 'text-gray-light hover:text-violet'}`}>{label}</span>
      </button>
    </Link>
  );
};

export default MobileNavButton;
