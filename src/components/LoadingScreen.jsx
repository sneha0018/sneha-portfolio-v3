import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Increment progress counter smoothly
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsDone(true);
            setTimeout(onComplete, 500); // Trigger completion after exit animation
          }, 200);
          return 100;
        }
        // Speed up progress rendering
        const increment = Math.floor(Math.random() * 10) + 5;
        return Math.min(prev + increment, 100);
      });
    }, 60);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -50, transition: { duration: 0.5, ease: 'easeInOut' } }}
          className="fixed inset-0 bg-[#020804] z-[99999] flex flex-col items-center justify-center select-none"
        >
          {/* Glowing Background Glows */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-brandGreen/10 blur-[100px] pointer-events-none" />

          {/* Animated Logo */}
          <motion.div
            initial={{ scale: 0.6, opacity: 0, rotate: -45 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="w-24 h-24 mb-8"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className="w-full h-full">
              <defs>
                <linearGradient id="loadGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00f5d4" />
                  <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
              </defs>
              <circle cx="50" cy="50" r="42" fill="none" stroke="url(#loadGrad)" strokeWidth="2" strokeDasharray="12 6" className="animate-[spin_8s_linear_infinite]" />
              <path d="M42 35 C42 30, 58 30, 58 38 C58 45, 42 45, 42 52 C42 60, 58 60, 58 55" fill="none" stroke="url(#loadGrad)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.div>

          {/* Name & Tagline */}
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold font-sans tracking-wide text-white text-glow-white mb-2 text-center"
          >
            Sneha S
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 0.8 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-brandMint font-mono tracking-widest text-sm md:text-base mb-8 uppercase text-center"
          >
            Cloud • AI/ML • Developer
          </motion.p>

          {/* Progress Tracker UI */}
          <div className="w-[280px] md:w-[350px] bg-white/5 border border-white/10 rounded-full h-2 relative overflow-hidden mb-3">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: 'easeInOut' }}
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-brandGreen to-brandMint shadow-[0_0_8px_#10b981]"
            />
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs font-mono text-white/50 tracking-wider"
          >
            SYSTEM RECONSTRUCTING: {progress}%
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
