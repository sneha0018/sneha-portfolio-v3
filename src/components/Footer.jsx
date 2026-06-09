import React, { useEffect, useState } from 'react';
import { ChevronUp } from 'lucide-react';
import { FaLinkedin, FaGithub, FaInstagram, FaYoutube } from 'react-icons/fa6';

import { motion, AnimatePresence } from 'framer-motion';

const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="w-full py-12 px-4 md:px-12 border-t border-black/5 dark:border-white/5 bg-[#090909]/60 backdrop-blur-md relative overflow-hidden">
      {/* Footer glow overlay */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4/5 h-[1.5px] bg-gradient-to-r from-transparent via-brandOrange to-transparent shadow-[0_0_15px_#ff5722]" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Footer Brand */}
        <div className="text-left flex flex-col items-center md:items-start gap-1">
          <div className="font-sans font-bold text-lg tracking-wider text-glow-white">
            SNEHA <span className="text-brandOrange">S</span>
          </div>
          <p className="text-xs font-mono text-slate-400 dark:text-white/40 uppercase tracking-widest">
            Cloud • AI/ML • Developer
          </p>
        </div>

        {/* Copyright */}
        <div className="text-xs font-mono text-slate-400 dark:text-white/35">
          &copy; {new Date().getFullYear()} Sneha S. All Rights Reserved. Built with Premium UX.
        </div>

        {/* Social Icons */}
        <div className="flex gap-4">
          {[
            { icon: <FaLinkedin size={15} />, href: 'https://linkedin.com' },
            { icon: <FaGithub size={15} />, href: 'https://github.com/sneha0018' },
            { icon: <FaInstagram size={15} />, href: 'https://www.instagram.com/logic_launchpoint' },
            { icon: <FaYoutube size={15} />, href: 'https://youtube.com/@logiclaunchpoint' },
          ].map((social, idx) => (
            <a
              key={idx}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 flex items-center justify-center text-slate-500 dark:text-slate-500 dark:text-white/50 hover:text-brandOrange hover:border-brandOrange/30 hover:shadow-[0_0_10px_rgba(255,87,34,0.15)] transition-all duration-300 interactive-element"
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>

      {/* Floating Back To Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-50 w-11 h-11 rounded-xl glass border border-brandOrange/35 flex items-center justify-center text-brandOrange hover:bg-brandOrange hover:text-white hover:shadow-[0_0_15px_rgba(255,87,34,0.35)] transition-all duration-300 interactive-element"
            title="Back to Top"
          >
            <ChevronUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
};

export default Footer;
