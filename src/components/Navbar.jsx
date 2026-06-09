import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = ({ currentSlide, onNavigate }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 0, label: 'INDEX' },
    { id: 1, label: 'STUDIO' },
    { id: 2, label: 'STACK' },
    { id: 3, label: 'WORK' },
    { id: 4, label: 'JOURNAL' },
  ];

  return (
    <header className="fixed top-6 md:top-10 left-0 w-full z-50 px-4 md:px-12 pointer-events-none">
      <div className="mx-auto max-w-7xl flex items-center justify-between pointer-events-auto">
        
        {/* Left Logo - Green Custom SVG Emblem */}
        <div 
          onClick={() => onNavigate(0)} 
          className="flex items-center justify-center w-10 h-10 p-1 border border-brandGreen/25 rounded-lg bg-[#020804]/80 backdrop-blur-md cursor-pointer hover:border-brandMint/45 hover:shadow-[0_0_10px_rgba(0,245,212,0.3)] transition-all duration-300 group"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <linearGradient id="navGreenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00f5d4" />
                <stop offset="100%" stopColor="#10b981" />
              </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="42" fill="none" stroke="url(#navGreenGrad)" strokeWidth="3" strokeDasharray="10 5" />
            <path d="M42 35 C42 30, 58 30, 58 38 C58 45, 42 45, 42 52 C42 60, 58 60, 58 55" fill="none" stroke="url(#navGreenGrad)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* Center Capsule Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-1.5 px-2 py-1.5 border border-brandGreen/15 rounded-xl bg-[#020804]/80 backdrop-blur-md">
          {navLinks.map((link) => {
            const isActive = currentSlide === link.id;
            return (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className={`relative text-[10px] font-mono font-bold tracking-widest uppercase py-1.5 px-4 rounded-lg transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'text-brandMint border border-brandGreen/35 bg-brandGreen/10 shadow-[0_0_12px_rgba(16,185,129,0.15)]'
                    : 'text-white/60 hover:text-white border border-transparent'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls - Mobile Menu Toggle */}
        <div className="flex items-center md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2.5 rounded-lg border border-brandGreen/20 bg-[#020804]/80 backdrop-blur-md text-white hover:text-brandMint transition-colors duration-200"
          >
            {isMobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="fixed top-20 md:top-24 left-4 right-4 z-40 bg-[#020804]/95 border border-brandGreen/25 rounded-2xl p-5 shadow-2xl flex flex-col gap-2.5 pointer-events-auto md:hidden"
          >
            {navLinks.map((link) => {
              const isActive = currentSlide === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onNavigate(link.id);
                  }}
                  className={`w-full text-center py-2.5 px-4 rounded-xl text-xs font-mono font-bold tracking-widest uppercase transition-all duration-200 border ${
                    isActive
                      ? 'text-brandMint bg-brandGreen/10 border-brandGreen/30 shadow-[0_0_10px_rgba(16,185,129,0.15)]'
                      : 'text-white/60 hover:bg-white/5 border-transparent'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
