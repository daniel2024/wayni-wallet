'use client'
import React, { Suspense, useEffect } from 'react'
import AvatarProfile from '../AvatarProfile'
import Balance from '../Balance'
import { useUserProfileQuery } from '@/hooks/query/useUSerQuery'
import { useWalletStore } from '@/components/providers/WalletProvider'
import BalanceSkeleton from '../HeaderHomeSkeleton'


const HeaderHome = () => {
    const { data, isLoading, isSuccess } = useUserProfileQuery()
    const balance = useWalletStore((state) => state.balance);
    const setUserProfile = useWalletStore((state) => state.setUserProfile);

    useEffect(() => {
        if (isSuccess) {
            setUserProfile(data)
        }

    }, [data, setUserProfile]);

    if (isLoading) {
        return <BalanceSkeleton></BalanceSkeleton>
    }

    return (
        <React.Fragment>
            <AvatarProfile
                fullName={`${data?.name.first} ${data?.name.last}`}
                avatar={data?.picture.large as string} />
            <Balance amount={balance} />
        </React.Fragment>

    )
}

export default HeaderHome




