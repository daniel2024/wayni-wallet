'use client';

import React from 'react';

export default function Loader({ size = 24, color = '#6EE7B7' }: { size?: number; color?: string }) {
  return (
    <div style={{ width: size, height: size }} className="flex items-center justify-center">
      <svg viewBox="0 0 24 24" fill="none" width={size} height={size}>
        <circle cx="12" cy="12" r="10" stroke="rgba(0,0,0,0.06)" strokeWidth="4" />
        <g>
          <path d="M22 12a10 10 0 0 1-10 10" stroke={color} strokeWidth="4" strokeLinecap="round" />
          <animateTransform
            attributeName="transform"
            attributeType="XML"
            type="rotate"
            from="0 12 12"
            to="360 12 12"
            dur="1s"
            repeatCount="indefinite"
          />
        </g>
      </svg>
    </div>
  );
}
