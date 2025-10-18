'use client';

import React from 'react';

type Variant = 'primary' | 'secondary' | 'outline';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  className?: string;
}

const variantClasses: Record<Variant, string> = {
  primary: 'bg-primary text-white ',
  secondary: 'bg-white text-primary font-bold ',
  outline: 'bg-transparent  border border-white border-2 text-white font-bold  ',
};

export default function Button({ variant = 'primary', className = '', children, ...rest }: ButtonProps) {
  const classes = `font-semibold py-3 px-10 rounded-full  disabled:opacity-50  ${variantClasses[variant]} ${className}`.trim();
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
