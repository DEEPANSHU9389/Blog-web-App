import React from 'react';

export default function Card({ title, children, className = '', onClick }) {
  const clickable = onClick ? 'cursor-pointer hover:shadow-lg' : '';
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-lg shadow-md p-6 transition-shadow ${clickable} ${className}`}
    >
      {title && <h3 className="text-xl font-semibold mb-4">{title}</h3>}
      <div>{children}</div>
    </div>
  );
}
