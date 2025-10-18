import { User } from "@/types/user";
import ProfileDetailRow from "./ProfileDetailRow";
import Avatar from "@/components/common/Avatar";

interface UserProfileCardProps {
  user: User;
}

const UserProfileCard: React.FC<UserProfileCardProps> = ({ user }) => {
  
  const fullName = `${user?.name?.first} ${user?.name?.last}`;
  
  const profileImage = user?.picture?.large ; 
  const streetAddress = `${user?.location.street.name} ${user?.location.street.number}`;

  return (
    <div className="bg-white rounded-xl ">
      
      <div className="flex flex-col items-center  pb-6 mb-6">
        <Avatar src={profileImage} alt={fullName} size={237} /> 
        <h1 className="text-2xl font-bold mt-4 text-gray-900">{fullName}</h1>
      </div>

      <div className="space-y-3">
        <ProfileDetailRow label="City" value={user?.location.city} />
        <ProfileDetailRow label="State" value={user?.location.state} />
        <ProfileDetailRow label="Street" value={streetAddress} />
        <ProfileDetailRow label="Email" value={user?.email} />
        <ProfileDetailRow label="Phone" value={user?.phone} />
      </div>
   
    </div>
  );
};

export default UserProfileCard;