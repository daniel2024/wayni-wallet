'use client';

import React, { useState } from 'react';
import { formatCurrency } from '@/utils';

interface AmountInputProps {
  value: number;
  onChange: (v: number) => void;
  currency?: string;
}

export default function AmountInput({
  value,
  onChange,
  currency = '$',
}: AmountInputProps) {
  const [displayValue, setDisplayValue] = useState(formatCurrency(value, currency));
  const [isFocused, setIsFocused] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let raw = e.target.value;

    // permitimos escribir solo dígitos, punto o coma
    const numericString = raw.replace(/[^\d.,]/g, '').replace(',', '.');
    setDisplayValue(numericString);

    const num = parseFloat(numericString);
    onChange(isNaN(num) ? 0 : num);
  };

  const handleFocus = () => {
    setIsFocused(true);
    setDisplayValue(value ? value.toString() : '');
  };

  const handleBlur = () => {
    setIsFocused(false);
    setDisplayValue(formatCurrency(value, currency));
  };

  return (
    <div className="w-full flex flex-col items-center">
      <label className="text-center mb-2 font-medium text-gray-700">
        Set Amount
      </label>

      <input
        type="text"
        value={displayValue}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        inputMode="decimal"
        className="text-3xl font-bold text-center bg-transparent focus:outline-none focus:ring-0 appearance-none"
        placeholder={`${currency} 0`}
      />
    </div>
  );
}