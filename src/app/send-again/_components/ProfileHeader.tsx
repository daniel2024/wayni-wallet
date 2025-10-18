'use client';

import React from 'react';
import Avatar from '@/components/common/Avatar';

interface ProfileHeaderProps {
  fullName: string;
  avatarUrl: string;
}


export default function ProfileHeader({ avatarUrl, fullName }: ProfileHeaderProps) {

  return (
    <div className="flex flex-col items-center gap-3">
      <Avatar src={avatarUrl} alt={fullName} size={65} />
      <div className="text-center text-lg font-medium">{fullName}</div>
    </div>
  );
}
