'use client';

import React from 'react';

const Card = ({ children, className = '', hover = false, ...props }) => {
  const hoverClass = hover ? 'hover:-translate-y-1 hover:shadow-xl transition-all duration-300' : '';
  
  return (
    <div
      className={`bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-white/5 ${hoverClass} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

const CardHeader = ({ children, className = '' }) => (
  <div className={`px-6 py-4 border-b border-white/10 ${className}`}>
    {children}
  </div>
);

const CardBody = ({ children, className = '' }) => (
  <div className={`px-6 py-4 ${className}`}>
    {children}
  </div>
);

const CardFooter = ({ children, className = '' }) => (
  <div className={`px-6 py-4 border-t border-white/10 ${className}`}>
    {children}
  </div>
);

Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;

export default Card;