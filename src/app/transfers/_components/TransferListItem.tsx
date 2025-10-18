import Avatar from "@/components/common/Avatar";
import { formatCurrency,formatTransactionDate } from "@/utils";

interface TransferListItemProps {
    recipientName: string;
    recipientImage: string;
    dateText: string;
    amount: number;
}

const TransferListItem = ({
    recipientName,
    recipientImage,
    dateText,
    amount
}: TransferListItemProps) => {


    return (
        <div className="flex justify-between items-center  ">

            <div className="flex items-center gap-[12px]">
                <Avatar src={recipientImage} alt={recipientName} size={60} />
                <div className="flex flex-col">
                    <label className="text-black font-light">{recipientName}</label>
                    <label className="text-[#999999] text-[14px]">{formatTransactionDate(dateText)}</label>
                </div>
            </div>

            <label className="text-[#121212] font-bold text-[18px]">
                {formatCurrency(amount)}
            </label>
        </div>
    );
};

export default TransferListItem;