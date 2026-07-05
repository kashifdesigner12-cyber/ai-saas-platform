'use client';

import React from 'react';

const Badge = ({ 
  children, 
  variant = 'info',
  className = '',
  ...props 
}) => {
  const variants = {
    info: 'bg-blue-500/20 text-blue-400 border border-blue-500/20',
    success: 'bg-green-500/20 text-green-400 border border-green-500/20',
    warning: 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/20',
    danger: 'bg-red-500/20 text-red-400 border border-red-500/20',
    primary: 'bg-purple-500/20 text-purple-400 border border-purple-500/20',
    secondary: 'bg-gray-500/20 text-gray-400 border border-gray-500/20',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
};

export default Badge;