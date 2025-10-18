'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { AppRoutes } from '@/constants/routes';
import { useWalletStore } from '@/components/providers/WalletProvider';

export const useRequiredWalletData = () => {
  const router = useRouter();
  const walletStore = useWalletStore(state => state);

  useEffect(() => {
    if (!walletStore.destinationUser) {
      router.push(AppRoutes.PATHS.home);
    }
  }, [walletStore, router]);

  return walletStore;
};