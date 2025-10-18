'use client'
import HeaderBack from '@/components/common/HeaderBack'
import { useRouter } from 'next/navigation';
import React from 'react'
import UserProfileCard from './_components/UserProfileCard';
import { useWalletStore } from '@/components/providers/WalletProvider';
import { User } from '@/types/user';

const Profile = () => {
    const router = useRouter()
    const userProfile = useWalletStore(state => state.userProfile);

    return (
        <div className='flex flex-col pt-[24px] h-screen overflow-hidden'>
            <HeaderBack title='Profile' onBack={() => router.back()} />
            <main className='pt-[24px] mt-[39px] px-[20px] bg-white rounded-t-[40px]   h-full gap-[24px] flex flex-col'>
                <UserProfileCard user={userProfile as User } />
            </main>
        </div>
    )
}

export default Profile