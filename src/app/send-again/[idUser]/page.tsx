'use client'
import HeaderBack from '@/components/common/HeaderBack';
import { useRouter } from 'next/navigation'
import React, { useState } from 'react';
import Balance from '../_components/Balance';
import ProfileHeader from '../_components/ProfileHeader';
import { useRequiredWalletData } from '../../../hooks/useRequireDestinationUser';
import Loader from '@/components/common/Loader';
import AmountInput from '../_components/AmountInput';
import Notes from '../_components/Notes';
import Button from '@/components/common/Button';
import { useSendForm } from '../_hooks/useSendForm';

const SendAgain = () => {
  const router = useRouter();
  const { balance, destinationUser  } = useRequiredWalletData();
  const { amount, isValid, note, setAmount, setNote, error, handleSubmit } = useSendForm({ destinationUser });

  if (!destinationUser) {
    return <div className='flex justify-center items-center h-screen'><Loader size={68}></Loader></div>;
  }

  return (
    <div className=" relative h-screen flex flex-col pt-[24px] overflow-hidden">
      <HeaderBack onBack={() => router.back()} title='Send Again' />
      <Balance amount={balance} />
      <main
        className='pt-[24px] mt-[39px] px-[10px] bg-white rounded-t-[40px]  relative  h-full gap-[32px] flex flex-col'>
        <ProfileHeader
          fullName={`${destinationUser!.name.first} ${destinationUser!.name.last}`}
          avatarUrl={destinationUser!.picture.large} />

        <AmountInput value={amount} onChange={setAmount} />
        {error && <p className='text-error'>{error}</p>}
        <Notes value={note} onChange={setNote} />
        <div className='mt-auto pb-4'>
          <Button className='w-full' disabled={!isValid} onClick={handleSubmit}>
            Proceed to Transfer
          </Button>
        </div>
      </main>


    </div>
  )
}

export default SendAgain