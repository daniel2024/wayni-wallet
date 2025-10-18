import { formatTimeTransfer, formatTransferDate } from '@/utils';
import DetailRow from './DetailRow';

interface TransactionDetailsProps {
    payment: number;
    notes: string;
    date: string;
    referenceNumber: string;
}

const TransactionDetails = ({ payment, notes, date, referenceNumber }: TransactionDetailsProps) => {
    return (
        <div>
            <h2 className="text-xl font-bold text-gray-800 mb-4  pb-2">Transaction Details</h2>
            <div className="space-y-1">
                <DetailRow label="Payment" value={`$${payment}`} />
                <DetailRow label="Notes" value={notes || '-'} />
                <DetailRow label="Date" value={formatTransferDate(date)} />
                <DetailRow label="Time" value={formatTimeTransfer(date)} />
                <DetailRow label="Reference Number" value={'#'+referenceNumber.split('-')[0]} />
            </div>
        </div>
    );
};

export default TransactionDetails;