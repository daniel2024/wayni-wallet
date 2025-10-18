'use client'
import { formatCurrency } from '@/utils'
import React from 'react'

interface BalanceProps {
    amount: number;
}

const Balance = ({amount}:BalanceProps) => {
  return (
         <div className='flex flex-col text-white justify-center items-center gap-[8px] mt-[32px]'>
            <label>Your Balance</label>
            <label className='font-bold text-[24px]'>{formatCurrency(amount)}</label>
          </div>
  )
}

export default Balance