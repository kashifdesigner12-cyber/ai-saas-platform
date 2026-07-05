'use client';

import React from 'react';
import { motion } from 'framer-motion';

const integrations = [
  { name: 'Slack', icon: '💬', color: 'from-green-500 to-green-400' },
  { name: 'Salesforce', icon: '☁️', color: 'from-blue-500 to-blue-400' },
  { name: 'Google', icon: '🔍', color: 'from-yellow-500 to-red-500' },
  { name: 'GitHub', icon: '🐙', color: 'from-gray-500 to-gray-400' },
  { name: 'AWS', icon: '☁️', color: 'from-orange-500 to-orange-400' },
  { name: 'Zapier', icon: '⚡', color: 'from-purple-500 to-pink-500' },
  { name: 'Shopify', icon: '🛍️', color: 'from-green-500 to-emerald-500' },
  { name: 'Stripe', icon: '💳', color: 'from-blue-500 to-indigo-500' },
];

export default function Integrations() {
  return (
    <section className="py-20 bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-5"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 text-blue-400 text-sm font-medium mb-4 border border-blue-500/20">
            🔌 Integrations
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Connect with Your Favorite Tools
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Seamlessly integrate with 100+ popular tools and services
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {integrations.map((integration, index) => (
            <motion.div
              key={integration.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              whileHover={{ 
                scale: 1.05,
                y: -5,
                transition: { duration: 0.2 }
              }}
              className="glass-card rounded-2xl p-6 text-center group cursor-pointer"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${integration.color} flex items-center justify-center text-2xl mx-auto mb-3 group-hover:scale-110 transition-transform duration-300`}>
                {integration.icon}
              </div>
              <p className="text-white font-medium text-sm">{integration.name}</p>
              <p className="text-xs text-gray-400 mt-1">Connected</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}