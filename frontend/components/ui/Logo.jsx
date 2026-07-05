'use client';

import React from 'react';

export default function Logo({ dark = false, className = '' }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
        AI
      </div>
      <span className={`text-xl font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>
        AI<span className="text-blue-600">SaaS</span>
      </span>
    </div>
  );
}