interface DetailRowProps {
    label: string;
    value: string | number;
}

const DetailRow = ({ label, value }: DetailRowProps) => {
    return (
        <div className="flex justify-between py-1">
            <label className="text-[#999999] font-medium">{label}</label>
            <span className="text-black font-semibold">{value}</span>
        </div>
    );
};

export default DetailRow;