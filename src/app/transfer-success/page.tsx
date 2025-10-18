'use client';
import Button from '@/components/common/Button';
import React from 'react'
import SuccessHeader from './_components/SuccessHeader';
import RecipientInfo from './_components/RecipientInfo';
import { useRequiredWalletData } from '@/hooks/useRequireDestinationUser';
import Loader from '@/components/common/Loader';
import TransactionDetails from './_components/TransactionDetails';
import { useRouter } from 'next/navigation';
import { AppRoutes } from '@/constants/routes';

const TransferSuccess = () => {
  const { destinationUser, getLastTransaction } = useRequiredWalletData();
  const {date, amount,  id, description } = getLastTransaction()!;
  const router = useRouter();
  const handleGoToHome =() => router.push(AppRoutes.PATHS.home)

  if (!destinationUser) {
    return <div className='flex justify-center items-center h-screen'><Loader size={68}></Loader></div>;
  }

  return (
    <div className='flex flex-col p-[20px] pt-[80px] gap-[40px] h-screen justify-between'>
      <div className='h-full bg-white rounded-[40px] px-[20px] pt-[48px]'>
        <SuccessHeader />
        <RecipientInfo name={`${destinationUser!.name.first}  ${destinationUser!.name.last}`} imageSrc={destinationUser!.picture.large} />
        <TransactionDetails date={date as string} notes={description} referenceNumber={id} payment={amount}/>
      </div>
      <div className='flex flex-col gap-[20px]'>
        <Button variant='outline'>Share</Button>
        <Button variant='secondary' onClick={handleGoToHome}>Back to Home</Button>
      </div>
    </div>
  )
}

export default TransferSuccess;