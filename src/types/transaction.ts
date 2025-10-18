import { User } from "./user";

export type TransactionType = 'transfer' | 'deposit' | 'payment';
export type TransactionDirection = 'in' | 'out';

export interface Transaction {
  id: string;
  destinationUser?: Partial<User>;
  amount: number;
  date: string | Date;
  description: string;
  type: TransactionType;
  direction: TransactionDirection;
  currency: string;
    
}