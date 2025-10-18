'use client';
import { useWalletStore } from '@/components/providers/WalletProvider';
import { User } from '@/types/user';
import { formatCurrency } from '@/utils';
import { createTransfer } from '@/utils/transactions';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppRoutes } from '@/constants/routes';

interface UseSendFormParams {
  initialAmount?: number;
  initialNote?: string;
  destinationUser: User | null ;
}

export function useSendForm({ initialAmount = 0, initialNote = '', destinationUser }: UseSendFormParams) {
  const { balance, setBalance, addTransaction } = useWalletStore(state => state);
  const [amount, setAmount] = useState(initialAmount);
  const [note, setNote] = useState(initialNote);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const isValid = amount > 0 && amount <= balance;

  useEffect(() => {
    if (amount > balance) {
      setError(`El monto excede su saldo disponible ${formatCurrency(balance)}.`);
    } else {
      setError(null);
    }
  }, [amount, balance]);

  const reset = () => {
    setAmount(initialAmount);
    setNote(initialNote);
    setError(null);
  };

  const handleSubmit = () => {
    if (!isValid) return;
    setBalance(balance - amount);

    const user = destinationUser!;

    const transaction = createTransfer({ destinationUser: user , description: note, currency: '$', amount });
    addTransaction(transaction);
    router.push(AppRoutes.PATHS.transferSuccess);
    reset();

  };

  return {
    amount,
    setAmount,
    note,
    setNote,
    error,
    isValid,
    reset,
    handleSubmit,
  };
}