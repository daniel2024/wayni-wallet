import Avatar from '@/components/common/Avatar';
import Link from 'next/link';
import { User } from '@/types/user';
import React from 'react';
import {AppRoutes} from '@/constants/routes';

interface ContactAvatarProps {
  contact: User;
  onSelect?: (user: User) => void;
}

const ContactAvatar: React.FC<ContactAvatarProps> = ({ contact, onSelect }) => {
  const fullName = `${contact.name.first} ${contact.name.last}`;

  return (
    <div className='flex-none flex flex-col gap-[16px] justify-center items-center w-[80px]'>
      <Link href={`${AppRoutes.PATHS.sendAgain}/${contact.id}`} onClick={() => onSelect?.(contact)}>
        <Avatar size={65} alt={fullName} src={contact.picture.medium} />
      </Link>
      <span className='text-[14px]'>{contact.name.first}</span>
    </div>
  );
};

export default ContactAvatar;
