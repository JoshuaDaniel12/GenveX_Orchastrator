import React from 'react';

export default function Logo({
  size = 32,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  return (
    <img
      src="/logo.png"
      alt="GENVEX"
      style={{
        height: size,
        width: 'auto',
        objectFit: 'contain',
        display: 'block',
      }}
      className={className}
    />
  );
}
