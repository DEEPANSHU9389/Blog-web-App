
import React from 'react';

export default function Loader({ size = 8, className = '' }) {
  const s = `${size} ${size}`;
  return (
    <div
      className={`inline-block animate-spin rounded-full border-4 border-t-blue-600 border-gray-200 ${className}`}
      style={{ width: `${size}rem`, height: `${size}rem` }}
    />
  );
}
