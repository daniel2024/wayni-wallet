'use client';

import { ReactNode, createContext, useContext, useEffect, useRef } from 'react';
import { createWalletStore, WalletStore } from '@/store/walletStore';
import { useStore } from 'zustand';

const WalletStoreContext = createContext<ReturnType<typeof createWalletStore> | null>(null);

export function WalletProvider({
  children,
  initState,
}: {
  children: ReactNode;
  initState?: Partial<WalletStore>;
}) {
  
  const storeRef = useRef<ReturnType<typeof createWalletStore>>(null);

  if (!storeRef.current) {
    storeRef.current = createWalletStore(initState);
  }
  return <WalletStoreContext.Provider value={storeRef.current}>{children}</WalletStoreContext.Provider>;
}

export function useWalletStore<T>(selector: (state: WalletStore) => T): T {
  const store = useContext(WalletStoreContext);
  if (!store) throw new Error('useWalletContext is used inside   <WalletProvider>');
  return useStore(store, selector);
}