'use client';

import React from 'react';

const features = [
  {
    icon: '🤖',
    title: 'AI-Powered Automation',
    description: 'Automate repetitive tasks with intelligent AI agents that learn and adapt to your workflow.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: '📊',
    title: 'Advanced Analytics',
    description: 'Get actionable insights with real-time analytics and customizable dashboards.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: '☁️',
    title: 'Cloud Integration',
    description: 'Seamlessly connect with your favorite cloud services and tools.',
    color: 'from-green-500 to-teal-500',
  },
  {
    icon: '🔒',
    title: 'Enterprise Security',
    description: 'Bank-grade security with end-to-end encryption and compliance standards.',
    color: 'from-red-500 to-orange-500',
  },
  {
    icon: '⚡',
    title: 'Lightning Fast',
    description: 'Process data and generate results in milliseconds with our optimized infrastructure.',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    icon: '👥',
    title: 'Team Collaboration',
    description: 'Work together seamlessly with real-time collaboration and sharing features.',
    color: 'from-indigo-500 to-purple-500',
  },
];

export default function Features() {
  return (
    <section className="py-20 md:py-28 bg-slate-900/50 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-b from-blue-500/10 to-transparent opacity-50 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-t from-purple-500/10 to-transparent opacity-50 rounded-full blur-3xl"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 text-blue-400 text-sm font-medium mb-4 border border-blue-500/20">
          
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Powerful features designed to help you leverage AI and drive business growth
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="group relative bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-xl hover:shadow-2xl hover:shadow-blue-500/10 border border-white/5 p-8 hover:-translate-y-2 transition-all duration-500"
            >
              {/* Icon */}
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center text-3xl mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>

              {/* Learn More Link */}
              <div className="mt-6 flex items-center text-blue-400 font-medium group-hover:text-blue-300">
                <span>Learn More</span>
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>

              {/* Hover Gradient Border */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${feature.color} blur-xl opacity-20`}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}