'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Hero() {
  const canvasRef = useRef(null);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopIndex, setLoopIndex] = useState(0);
  
  const words = ['Solutions', 'Automation', 'Intelligence', 'Innovation'];

  // Typing Animation
  useEffect(() => {
    const currentWord = words[loopIndex % words.length];
    let timeout;

    if (isDeleting) {
      timeout = setTimeout(() => {
        setTypedText(currentWord.substring(0, typedText.length - 1));
        if (typedText.length === 0) {
          setIsDeleting(false);
          setLoopIndex(loopIndex + 1);
        }
      }, 50);
    } else {
      timeout = setTimeout(() => {
        setTypedText(currentWord.substring(0, typedText.length + 1));
        if (typedText.length === currentWord.length) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      }, 100);
    }

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, loopIndex]);

  // Particle Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.opacity = Math.random() * 0.5 + 0.2;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(96, 165, 250, ${this.opacity})`;
        ctx.fill();
      }
    }

    const init = () => {
      particles = [];
      const particleCount = Math.min(80, window.innerWidth / 10);
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    const connectParticles = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(96, 165, 250, ${0.1 * (1 - distance / 150)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });
      connectParticles();
      animationId = requestAnimationFrame(animate);
    };

    init();
    animate();

    const handleResize = () => {
      resizeCanvas();
      init();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <section className="relative overflow-hidden min-h-screen flex items-center pt-16">
      {/* Canvas for Particles */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Animated Background Circles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float-reverse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float" style={{animationDelay: '4s'}}></div>
        <div className="absolute top-1/4 right-1/4 w-48 h-48 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float-reverse" style={{animationDelay: '3s'}}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Heading with Typing Animation */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-white">
              Transform Your Business with{' '}
              <span className="gradient-text">AI-Powered</span>{' '}
              <span className="gradient-text-2 inline-block min-w-[120px]">
                {typedText}
                <span className="animate-pulse">|</span>
              </span>
            </h1>

            <p className="text-xl text-gray-400 max-w-lg leading-relaxed">
              Automate workflows, generate insights, and scale your operations with 
              cutting-edge artificial intelligence technology.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link 
                  href="/register"
                  className="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 overflow-hidden"
                >
                  <span className="relative z-10">🚀 Start Free Trial</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute inset-0 bg-white/20 animate-shimmer"></div>
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link 
                  href="/features"
                  className="inline-flex items-center justify-center px-8 py-4 bg-white/5 text-white font-semibold rounded-xl border border-white/10 hover:bg-white/10 hover:border-white/20 hover:shadow-lg transition-all duration-300"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Watch Demo
                </Link>
              </motion.div>
            </div>

            {/* Trust Indicators */}
            <motion.div 
              className="flex items-center gap-8 pt-8 border-t border-white/10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <motion.div 
                    key={i} 
                    className="w-12 h-12 rounded-full border-2 border-slate-900 bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center text-white font-bold text-sm"
                    whileHover={{ scale: 1.1, rotate: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    {String.fromCharCode(64 + i)}
                  </motion.div>
                ))}
                <div className="w-12 h-12 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-white font-bold text-sm">
                  +5K
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  ⭐ 4.9/5 from 10,000+ users
                </p>
                <p className="text-xs text-gray-400">
                  Trusted by leading companies worldwide
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Stats Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl blur-2xl opacity-20 animate-float"></div>
            <div className="relative glass-effect rounded-3xl shadow-2xl p-8 border border-white/10">
              <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center text-white text-xl animate-glow">
                      🤖
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">AI Assistant</p>
                      <p className="text-xs text-green-400 font-medium animate-pulse">● Active</p>
                    </div>
                  </div>
                  <span className="text-xs text-gray-400 bg-white/5 px-3 py-1 rounded-full border border-white/10">v3.2.1</span>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Tasks Automated', value: '1,234', change: '+12%', icon: '📊' },
                    { label: 'AI Accuracy', value: '98.7%', change: '+0.5%', icon: '🎯' },
                    { label: 'Time Saved', value: '47hrs', change: '+8%', icon: '⏱️' },
                    { label: 'Success Rate', value: '99.2%', change: '+2%', icon: '✨' },
                  ].map((stat, index) => (
                    <motion.div 
                      key={stat.label} 
                      className="bg-white/5 rounded-xl p-4 text-center hover:bg-white/10 transition-all duration-300 group cursor-pointer border border-white/5"
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="text-2xl mb-1">{stat.icon}</div>
                      <motion.p 
                        className="text-2xl font-bold text-white group-hover:gradient-text transition-all duration-300"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                      >
                        {stat.value}
                      </motion.p>
                      <p className="text-xs text-gray-400 mt-1">{stat.label}</p>
                      <span className="text-xs text-green-400 font-medium mt-1 inline-block">{stat.change}</span>
                    </motion.div>
                  ))}
                </div>

                {/* AI Suggestion */}
                <motion.div 
                  className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl p-4 border border-blue-500/20"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-white text-sm flex-shrink-0 mt-0.5 animate-pulse-slow">
                      💡
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-medium">AI SUGGESTION</p>
                      <p className="text-sm text-gray-300 font-medium">
                        Optimize your workflow with our new automation features
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}