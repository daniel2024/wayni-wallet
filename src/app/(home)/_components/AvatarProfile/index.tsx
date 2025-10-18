import Avatar from '@/components/common/Avatar';
import React from 'react'

interface AvatarProfileProps {
    fullName: string;
    avatar: string;
}

const AvatarProfile = ({ fullName, avatar }: AvatarProfileProps) => {
    return (
        <div className='flex flex-row text-white items-center gap-[14px] text-[15px] font-bold'>
            <Avatar size={34} src={avatar} alt={fullName}/>
            <span >{fullName}</span>
        </div>
    )
}

export default AvatarProfile