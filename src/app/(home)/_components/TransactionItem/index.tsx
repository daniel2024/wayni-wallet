import Icon from '@/components/common/Icon';
import { Transaction } from '@/types/transaction';
import { formatTransactionDate, formatCurrency } from '@/utils';

interface TransactionItemProps extends Omit<Transaction, 'id' | 'userId'> { }


const TransactionItem = ({ amount, currency, date, description, direction, type }: TransactionItemProps) => {
    const isPositive = direction === 'in';

    const textTransaction = description ? description : type; 

    const typeIcon = {
        transfer: 'transaction',
        deposit: 'cash',
        payment: 'down'
    }[type];

    return (
        <div className='flex flex-row  items-center w-full justify-between  gap-[12px]'>
            <div className='flex flex-row  gap-[12px] '>
                <div className='h-[52px] w-[52px] bg-[#F9F5FE] rounded-full flex justify-center items-center shrink-0'>
                    <Icon icon={typeIcon} size="23px" />
                </div>
                <div className='flex flex-col w-full'>
                    <span className='text-black text-[18px]'>{textTransaction}</span>
                    <span className='text-[#999999] text-[14px]'>{formatTransactionDate(date as string)}</span>
                </div>

            </div>
            <label className={`${isPositive ? 'text-positive' : 'text-negative'} font-bold text-[16px]  flex`} >
                {`${isPositive ? '+' : '-'}${formatCurrency(amount, currency)}`}
            </label>

        </div>
    )
}

export default TransactionItem