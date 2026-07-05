'use client';

import React from 'react';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-gray-400 relative overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-950"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-purple-500/20">
                AI
              </div>
              <span className="text-2xl font-bold text-white">
                AI<span className="text-blue-400">SaaS</span>
              </span>
            </div>
            <p className="mt-4 text-sm text-gray-500 max-w-xs leading-relaxed">
              Transform your business with AI-powered solutions. Next generation automation for modern teams.
            </p>
            <div className="flex gap-4 mt-6">
              {['🐦', '💼', '📱', '🎥'].map((icon, i) => (
                <div key={i} className="w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-xl cursor-pointer transition-all duration-300 hover:scale-110 hover:text-white">
                  {icon}
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Product</h3>
            <ul className="space-y-3">
              <li><Link href="/features" className="text-sm hover:text-white transition-colors hover:translate-x-1 inline-block">Features</Link></li>
              <li><Link href="/pricing" className="text-sm hover:text-white transition-colors hover:translate-x-1 inline-block">Pricing</Link></li>
              <li><Link href="#" className="text-sm hover:text-white transition-colors hover:translate-x-1 inline-block">Integrations</Link></li>
              <li><Link href="#" className="text-sm hover:text-white transition-colors hover:translate-x-1 inline-block">Changelog</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Company</h3>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-sm hover:text-white transition-colors hover:translate-x-1 inline-block">About</Link></li>
              <li><Link href="#" className="text-sm hover:text-white transition-colors hover:translate-x-1 inline-block">Blog</Link></li>
              <li><Link href="#" className="text-sm hover:text-white transition-colors hover:translate-x-1 inline-block">Careers</Link></li>
              <li><Link href="/contact" className="text-sm hover:text-white transition-colors hover:translate-x-1 inline-block">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Legal</h3>
            <ul className="space-y-3">
              <li><Link href="#" className="text-sm hover:text-white transition-colors hover:translate-x-1 inline-block">Privacy Policy</Link></li>
              <li><Link href="#" className="text-sm hover:text-white transition-colors hover:translate-x-1 inline-block">Terms of Service</Link></li>
              <li><Link href="#" className="text-sm hover:text-white transition-colors hover:translate-x-1 inline-block">Cookie Policy</Link></li>
              <li><Link href="#" className="text-sm hover:text-white transition-colors hover:translate-x-1 inline-block">Security</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © {currentYear} AI SaaS Platform. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-sm text-gray-500">
              Made with ❤️ for the future
            </span>
            <span className="text-sm text-gray-600">|</span>
            <span className="text-sm text-gray-500">
              🌍 English
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}