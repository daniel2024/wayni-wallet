'use client';

import React from 'react';

export default function Notes({ value, onChange }: { value: string; onChange: (s: string) => void }) {
  return (
    <div className='flex flex-col'>
      <label className="text-[18px]  text-gray-800 mb-[20px]">Notes</label>
      <textarea
        className="w-full p-4 bg-[#F7F7F7] border border-[#E6E6E6] rounded-xl  placeholder-gray-400 focus:outline-none focus:ring-2  transition duration-200"
        placeholder="For food"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}