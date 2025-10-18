

import { useEffect, useRef } from 'react';
import { createWalletStore, WalletStore } from '@/store/walletStore';
export function useInitWalletStore(initState?: Partial<WalletStore>) {

  const storeRef = useRef(createWalletStore(initState));


  return storeRef.current;
}
