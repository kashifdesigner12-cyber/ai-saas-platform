'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/landing/Navbar';
import Footer from '@/components/landing/Footer';

const team = [
  {
    name: 'Sarah Johnson',
    role: 'CEO & Co-Founder',
    image: 'SJ',
    bio: 'Former AI researcher with 15+ years of experience in machine learning.',
  },
  {
    name: 'Michael Chen',
    role: 'CTO & Co-Founder',
    image: 'MC',
    bio: 'Full-stack engineer specializing in scalable AI infrastructure.',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Head of Product',
    image: 'ER',
    bio: 'Product leader with a passion for building user-centric AI solutions.',
  },
  {
    name: 'David Kim',
    role: 'Lead AI Engineer',
    image: 'DK',
    bio: 'PhD in Computer Science with focus on natural language processing.',
  },
  {
    name: 'Lisa Patel',
    role: 'Head of Design',
    image: 'LP',
    bio: 'Award-winning designer creating beautiful and intuitive interfaces.',
  },
  {
    name: 'James Wilson',
    role: 'Customer Success',
    image: 'JW',
    bio: 'Dedicated to ensuring our customers get the most value from our platform.',
  },
];

const values = [
  {
    icon: '🎯',
    title: 'Innovation First',
    description: 'We constantly push the boundaries of what\'s possible with AI technology.',
  },
  {
    icon: '🤝',
    title: 'Customer Success',
    description: 'Our customers\' success is our success. We\'re committed to delivering value.',
  },
  {
    icon: '🔒',
    title: 'Trust & Security',
    description: 'We prioritize security and privacy in everything we build.',
  },
  {
    icon: '🌍',
    title: 'Global Impact',
    description: 'We\'re building technology that makes a difference worldwide.',
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20 bg-slate-950">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
            <div className="absolute bottom-20 right-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Building the Future of{' '}
              <span className="gradient-text">AI Technology</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              We're a passionate team of innovators dedicated to making AI accessible and powerful for businesses of all sizes.
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-white/5 p-8 text-center">
                <div className="text-4xl mb-4">🚀</div>
                <h3 className="text-xl font-bold text-white mb-2">Our Mission</h3>
                <p className="text-gray-400">To democratize AI technology and empower businesses to achieve more with intelligent automation.</p>
              </div>
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-white/5 p-8 text-center">
                <div className="text-4xl mb-4">👁️</div>
                <h3 className="text-xl font-bold text-white mb-2">Our Vision</h3>
                <p className="text-gray-400">A world where every business can leverage the power of AI to innovate and grow.</p>
              </div>
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-white/5 p-8 text-center">
                <div className="text-4xl mb-4">💪</div>
                <h3 className="text-xl font-bold text-white mb-2">Our Values</h3>
                <p className="text-gray-400">Innovation, integrity, customer focus, and excellence in everything we do.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-white text-center mb-12">
              What We Stand For
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <div key={index} className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-white/5 p-6 text-center hover:-translate-y-1 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/10">
                  <div className="text-4xl mb-3">{value.icon}</div>
                  <h3 className="text-lg font-bold text-white mb-2">{value.title}</h3>
                  <p className="text-sm text-gray-400">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-12 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-white text-center mb-12">
              Meet Our Team
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {team.map((member, index) => (
                <div key={index} className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-white/5 p-6 text-center hover:-translate-y-1 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
                    {member.image}
                  </div>
                  <h3 className="text-lg font-bold text-white">{member.name}</h3>
                  <p className="text-sm text-blue-400 mb-2">{member.role}</p>
                  <p className="text-sm text-gray-400">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}