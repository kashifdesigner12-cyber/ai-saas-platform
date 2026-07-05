'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/landing/Navbar';
import Footer from '@/components/landing/Footer';

const features = [
  {
    icon: '🤖',
    title: 'AI-Powered Automation',
    description: 'Automate repetitive tasks with intelligent AI agents that learn and adapt to your workflow patterns.',
    details: [
      'Smart task scheduling and execution',
      'Adaptive learning algorithms',
      'Workflow optimization',
      '24/7 automated operations'
    ],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: '📊',
    title: 'Advanced Analytics',
    description: 'Get deep insights with real-time analytics, custom dashboards, and predictive intelligence.',
    details: [
      'Real-time data visualization',
      'Customizable dashboards',
      'Predictive analytics',
      'Performance metrics'
    ],
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: '☁️',
    title: 'Cloud Integration',
    description: 'Seamlessly connect with popular cloud services and tools for a unified workflow.',
    details: [
      '100+ integrations',
      'API access',
      'Webhook support',
      'Real-time sync'
    ],
    color: 'from-green-500 to-teal-500',
  },
  {
    icon: '🔒',
    title: 'Enterprise Security',
    description: 'Bank-grade security with end-to-end encryption and enterprise compliance standards.',
    details: [
      'End-to-end encryption',
      'GDPR compliant',
      'SOC2 certified',
      'Role-based access'
    ],
    color: 'from-red-500 to-orange-500',
  },
  {
    icon: '⚡',
    title: 'Lightning Fast',
    description: 'Process data and generate results in milliseconds with our optimized infrastructure.',
    details: [
      'Millisecond response time',
      'Global CDN',
      'Auto-scaling',
      '99.9% uptime'
    ],
    color: 'from-yellow-500 to-orange-500',
  },
  {
    icon: '👥',
    title: 'Team Collaboration',
    description: 'Work together seamlessly with real-time collaboration and advanced sharing features.',
    details: [
      'Real-time collaboration',
      'Team workspaces',
      'Permissions management',
      'Activity tracking'
    ],
    color: 'from-indigo-500 to-purple-500',
  },
  {
    icon: '🧠',
    title: 'Natural Language Processing',
    description: 'Advanced NLP capabilities for text analysis, sentiment detection, and language understanding.',
    details: [
      'Sentiment analysis',
      'Text classification',
      'Language translation',
      'Entity recognition'
    ],
    color: 'from-pink-500 to-rose-500',
  },
  {
    icon: '🎯',
    title: 'Predictive Intelligence',
    description: 'Leverage machine learning models to predict trends, behaviors, and outcomes.',
    details: [
      'Trend prediction',
      'Behavioral analysis',
      'Anomaly detection',
      'Forecasting models'
    ],
    color: 'from-cyan-500 to-blue-500',
  },
  {
    icon: '🔄',
    title: 'Workflow Automation',
    description: 'Create complex automated workflows with our drag-and-drop visual builder.',
    details: [
      'Visual workflow builder',
      'Custom triggers',
      'Conditional logic',
      'Error handling'
    ],
    color: 'from-teal-500 to-green-500',
  },
];

export default function FeaturesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20 bg-slate-950">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
            <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Powerful Features for{' '}
              <span className="gradient-text">Modern Teams</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Everything you need to leverage AI and drive business growth
            </p>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-12 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {features.map((feature, index) => (
                <div 
                  key={index} 
                  className="group bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-white/5 p-8 hover:-translate-y-2 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10"
                >
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center text-3xl mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed mb-4">
                    {feature.description}
                  </p>
                  <ul className="space-y-2">
                    {feature.details.map((detail, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                        <svg className="w-4 h-4 text-blue-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 border-t border-white/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Join thousands of businesses already using our platform
            </p>
            <Link 
              href="/register" 
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-105 transition-all duration-300"
            >
               Start Free Trial
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}