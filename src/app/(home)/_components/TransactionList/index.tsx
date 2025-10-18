import React from 'react'
import TransactionItem from '../TransactionItem';
import { useWalletStore } from '@/components/providers/WalletProvider';
const TransactionList = () => {

  const transactions = useWalletStore((state) => state.transactions)
    ;

  return (
    <div className='flex flex-col w-full gap-[16px] pr-[20px] overflow-y-auto flex-1 min-h-0 pb-[90px] no-scrollbar'>
      {transactions.map(transaction => {
        const { id, ...restTransaction } = transaction;
        return <TransactionItem key={transaction.id} {...restTransaction} />
      })}
    </div>
  )
}

export default TransactionList