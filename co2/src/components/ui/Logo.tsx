import React from 'react';

export default function Logo({ size = 32, className = '' }: { size?: number, className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M16 2L28 9V23L16 30L4 23V9L16 2Z"
        fill="currentColor"
        fillOpacity="0.15"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M16 7L24 11.5V20.5L16 25L8 20.5V11.5L16 7Z"
        fill="currentColor"
        fillOpacity="0.8"
      />
      <path
        d="M16 12L20 14V18L16 20L12 18V14L16 12Z"
        fill="var(--color-bg-primary, #0A0A0A)"
      />
    </svg>
  );
}
