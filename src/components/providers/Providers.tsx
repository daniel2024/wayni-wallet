'use client'
import React from "react";
import QueryProvider from "./QueryProvider";
import { WalletProvider } from "./WalletProvider";
import { transactionsMock } from "@/constants/mocks";


export interface ProvidersProps {
  children: React.ReactNode;
}

const Providers = ({ children }: ProvidersProps) => {

  return (
    <QueryProvider>
      <WalletProvider initState={{ transactions: transactionsMock }}>
        {children}
      </WalletProvider>
    </QueryProvider>
  );
}


export default Providers