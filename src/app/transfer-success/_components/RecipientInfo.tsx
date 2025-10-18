import Avatar from "@/components/common/Avatar";

interface RecipientInfoProps {
    name: string;
    imageSrc: string;
}

const RecipientInfo = ({ name, imageSrc }: RecipientInfoProps) => {
  return (
    <div className="mb-8">
      <h2 className="text-lg font-bold text-gray-800 text-center mb-4">Send to</h2>
      <div className="flex justify-center items-center space-x-4">
        <Avatar src={imageSrc} alt={name} />
        <p className="text-[16px] font-light text-gray-900">
          {name}
        </p>
      </div>
    </div>
  );
};

export default RecipientInfo;