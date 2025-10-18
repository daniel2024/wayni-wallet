import {  createStore } from 'zustand';
import { User } from '@/types/user';
import { Transaction } from '@/types/transaction';

export interface WalletStore {
  userProfile: User | null;
  destinationUser: User | null;
  contacts: User[];
  balance: number;
  transactions: Transaction[];
  setUserProfile: (user: User) => void;
  setDestinationUser: (user: User | null) => void;
  setContacts: (contacts: User[]) => void;
  setBalance: (balance: number) => void;
  setTransactions: (transactions: Transaction[]) => void;
  addTransaction: (transaction: Transaction) => void;
  getLastTransaction: () => Transaction | null;
}

export function getInitBalance(init?: Partial<WalletStore>): number {
  if (typeof window !== 'undefined') {
    const stored = window.localStorage.getItem('wallet.balance');
    if (stored !== null) {
      const parsed = Number(stored);
      if (!Number.isNaN(parsed)) return parsed;
    }

  }
  return init?.balance ?? 28000;
}

export function setPersistedBalance(balance: number) {
  if (typeof window !== 'undefined') {

    window.localStorage.setItem('wallet.balance', String(balance));

  }
}

export const createWalletStore = (init?: Partial<WalletStore>) =>
  createStore<WalletStore>()(
    (set,get) => ({
    userProfile: init?.userProfile ?? null,
    destinationUser: init?.destinationUser ?? null,
    contacts: init?.contacts ?? [],
    balance: getInitBalance(init),
    transactions: init?.transactions ?? [],
    setUserProfile: (user) => set({ userProfile: user }),
    setDestinationUser: (user) => set({ destinationUser: user }),
    setContacts: (contacts) => set({ contacts }),
    setBalance: (balance) => {
      setPersistedBalance(balance);
      set({ balance });
    },
    setTransactions: (transactions) => set({ transactions }),
    addTransaction: (transaction) =>
      set((state) => ({
        transactions: [transaction, ...state.transactions]
      })),
    getLastTransaction: () => {
      const transactions = get().transactions;
      return transactions.length > 0 ? transactions[0] : null;
    }
  }));



  