import { Transaction } from "@/types/transaction";
import { User } from "@/types/user";

interface CreateTransferInput{
  destinationUser?: User,
  description: string,
  currency: string,
  amount: number   
}

export function createTransfer({
  destinationUser,
  description,
  currency,
  amount = 0,
}: CreateTransferInput): Transaction {
  return {
    id: crypto.randomUUID(), 
    destinationUser,
    amount,
    date: new Date(),
    description,
    type : 'transfer',
    direction: 'out',
    currency,
  };
}