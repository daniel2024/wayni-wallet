import React from 'react';


interface ProfileDetailRowProps {
  label: string;
  value: string | number;
}

const ProfileDetailRow: React.FC<ProfileDetailRowProps> = ({ label, value }) => {
  return (
    <div className="flex justify-between py-1 text-base">
      <label className="text-gray-600 font-medium w-1/4 pr-4">{label}</label>
      <label className="text-gray-900 font-semibold w-3/4 text-right">
        {value}
      </label>
    </div>
  );
};

export default ProfileDetailRow;