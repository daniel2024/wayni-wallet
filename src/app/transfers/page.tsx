'use client'
import HeaderBack from '@/components/common/HeaderBack'
import { useRouter } from 'next/navigation';
import React, { useMemo } from 'react'
import TransferListItem from './_components/TransferListItem'
import { useWalletStore } from '@/components/providers/WalletProvider';
import { Transaction } from '@/types/transaction';
import HeaderTransfer from './_components/HeaderTransfer';
import useFilters from './hooks/useFilters';
const getTransfers = (transaction: Transaction) => {
  return transaction.type === 'transfer';
}



const Transfer = () => {
  const router = useRouter();

  const transactions = useWalletStore(state => state.transactions);
  const transfer = useMemo(() => transactions?.filter(getTransfers), [transactions])

  const { data: transfersFilter,  setFilter, filters } = useFilters({ data:transfer})


  return (
    <div className='flex flex-col pt-[24px] h-screen overflow-hidden'>
      <HeaderBack title='Transfers' onBack={() => router.back()} />
      <main className='pt-[24px] mt-[39px] px-[20px] bg-white rounded-t-[40px]   h-full gap-[24px] flex flex-col'>
        <HeaderTransfer
          onFilterSelect={setFilter}
          filters={filters}
        />
        <div className='overflow-y-auto no-scrollbar h-full flex flex-col gap-[24px] ' >
          {transfersFilter?.map((transfer) => <TransferListItem
            key={transfer.id}
            amount={transfer.amount}
            dateText={transfer.date as string}
            recipientImage={transfer.destinationUser?.picture?.large as string}
            recipientName={`${transfer.destinationUser?.name?.first} ${transfer.destinationUser?.name?.last}`}
          />
          )}
        </div>
      </main>
    </div>
  )
}

export default Transfer