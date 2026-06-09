import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Send } from "lucide-react";

const Hero = ({ onNavigate }) => {
  return (
    <div className="w-full h-full flex flex-col justify-start md:justify-center px-4 md:px-12 max-w-7xl mx-auto pt-20 md:pt-24 pb-28 md:pb-12 text-left relative z-10 scanline-overlay overflow-y-auto no-scrollbar">
      {/* Background ambient orbs */}
      <div className="absolute top-1/4 left-10 w-[200px] h-[200px] rounded-full bg-brandGreen/5 blur-[80px] animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[250px] h-[250px] rounded-full bg-brandMint/5 blur-[90px] animate-pulse-slow pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-12 items-center">
        {/* Left Content */}
        <div className="lg:col-span-7 flex flex-col justify-center order-2 lg:order-1">
          {/* Pill Tag */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 px-3 py-1 rounded-full border border-brandGreen/25 bg-brandGreen/5 w-fit mb-3.5 md:mb-5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-brandMint animate-ping" />
            <span className="text-[9px] md:text-[10px] font-mono font-bold uppercase tracking-widest text-brandMint">
              PORTFOLIO 2024 — OPEN TO WORK
            </span>
          </motion.div>

          {/* Big Stylized Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-4"
          >
            <h1 className="text-5xl md:text-8xl font-serif font-normal text-white leading-none tracking-tight">
              Sneha
            </h1>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-5xl md:text-8xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-brandGreen to-brandMint text-shadow-glow">
                S
              </span>
              <span className="text-3xl md:text-6xl text-brandMint font-serif font-bold animate-[pulse_1.5s_infinite]">.</span>
            </div>
          </motion.div>

          {/* Typing styled role subtitle */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mb-4 md:mb-6 font-mono text-sm md:text-lg font-medium text-brandMint italic"
          >
            Cloud Architect in the making_
          </motion.div>

          {/* Description Block */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="space-y-2 md:space-y-3.5 max-w-xl text-xs md:text-base text-white/70 leading-relaxed font-sans mb-6 md:mb-8"
          >
            <p className="font-semibold text-white/90">
              CSE student • AMC Engineering College, Bangalore • 7th Sem • CGPA 8+.
            </p>
            <p className="text-white/60 font-medium">
              Building at the intersection of cloud infrastructure and machine intelligence.
            </p>
          </motion.div>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-wrap gap-3 mb-6 md:mb-8"
          >
            <button
              onClick={() => onNavigate(3)} // Work is slide index 3
              className="group flex items-center gap-1.5 bg-gradient-to-r from-brandGreen to-brandMint text-[#020804] font-mono font-bold text-[10px] md:text-xs uppercase tracking-widest px-4 py-3 md:px-6 md:py-3.5 rounded-xl shadow-[0_4px_20px_rgba(16,185,129,0.3)] hover:shadow-[0_4px_30px_rgba(16,185,129,0.5)] transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer interactive-element"
            >
              View Work
              <ArrowRight
                size={12}
                className="group-hover:translate-x-1 transition-transform duration-300 md:w-3.5 md:h-3.5"
              />
            </button>

            {/* Resume Button */}
            <a
              href="https://drive.google.com/file/d/1_mwCwj3UwAA5BJbzaoi7QKXXtheCRLm7/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 border border-brandGreen/25 text-white font-mono font-bold text-[10px] md:text-xs uppercase tracking-widest px-4 py-3 md:px-6 md:py-3.5 rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 btn-glow-morph interactive-element"
            >
              Resume
              <Download size={12} className="md:w-3.5 md:h-3.5" />
            </a>

            <button
              onClick={() => onNavigate(5)} // Contact is slide index 5
              className="flex items-center gap-1.5 border border-brandGreen/25 text-white font-mono font-bold text-[10px] md:text-xs uppercase tracking-widest px-4 py-3 md:px-6 md:py-3.5 rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 btn-glow-morph interactive-element"
            >
              Contact Me
              <Send size={12} className="md:w-3.5 md:h-3.5" />
            </button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="flex items-center gap-3.5 text-[10px] md:text-xs font-mono tracking-widest"
          >
            <span className="text-white/40 uppercase">Find Me</span>
            <div className="flex gap-1.5">
              {[
                { label: "GITHUB", href: "https://github.com/sneha0018" },
                { label: "YOUTUBE", href: "https://youtube.com/@logiclaunchpoint" },
                { label: "INSTAGRAM", href: "https://www.instagram.com/logic_launchpoint" }
              ].map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2 py-1 md:px-3 md:py-1.5 rounded-lg border border-white/5 bg-white/5 hover:border-brandGreen/30 hover:bg-brandGreen/5 text-white/60 hover:text-brandMint transition-all duration-300 text-[8px] md:text-[10px] interactive-element"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Visuals - Orbit HUD & Stats Grid */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center order-1 lg:order-2 gap-8 py-4">
          
          {/* Orbit HUD Container - aspect-square and self-center prevent vertical grid stretching */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative w-[240px] h-[240px] md:w-[340px] md:h-[340px] aspect-square flex-shrink-0 self-center"
          >
            {/* Concentric rotating dashes */}
            <div className="absolute inset-0 border border-brandGreen/15 rounded-full hud-rotate-clockwise" style={{ borderStyle: "dashed" }} />
            <div className="absolute inset-4 border border-brandGreen/5 rounded-full hud-rotate-counter" style={{ borderStyle: "dotted", borderWidth: "2px" }} />
            <div className="absolute inset-8 border border-brandGreen/25 rounded-full hud-rotate-clockwise animate-[spin_40s_linear_infinite]" style={{ borderDasharray: "25 15 5 15" }} />

            {/* Orbiting Badges */}
            <div className="absolute -top-3 left-[40%] bg-darkCard border border-brandGreen/45 text-brandMint font-mono text-[9px] font-bold tracking-widest px-2.5 py-1 rounded-full shadow-[0_0_12px_rgba(16,185,129,0.2)] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-brandMint animate-pulse" /> AWS
            </div>
            
            <div className="absolute top-[48%] -right-4 bg-darkCard border border-brandGreen/45 text-brandMint font-mono text-[9px] font-bold tracking-widest px-2.5 py-1 rounded-full shadow-[0_0_12px_rgba(16,185,129,0.2)] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-brandMint animate-pulse" /> Py
            </div>

            <div className="absolute top-[48%] -left-4 bg-darkCard border border-brandGreen/45 text-brandMint font-mono text-[9px] font-bold tracking-widest px-2.5 py-1 rounded-full shadow-[0_0_12px_rgba(16,185,129,0.2)] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-brandMint animate-pulse" /> React
            </div>

            {/* Center Core HUD: perfect circle shape with Sneha's profile picture */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[160px] h-[160px] md:w-[240px] md:h-[240px] rounded-full flex flex-col items-center justify-center text-center shadow-2xl overflow-hidden group">
              {/* Outer circle border wrapper */}
              <div className="absolute inset-2 border border-brandGreen/20 rounded-full" />
              
              {/* Circular profile image card - fully round, uncovered */}
              <div className="glass rounded-full border border-brandGreen/35 w-[90%] h-[90%] flex flex-col items-center justify-center relative overflow-hidden glass-touch-effect interactive-element">
                <img
                  src="/images/sneha.jpg"
                  alt="Sneha S"
                  className="w-full h-full object-cover object-[center_12%] rounded-full scale-100 group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Anchored name badge below the center circle - outside the photo to prevent face overlap */}
            <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 bg-[#020804]/90 backdrop-blur-md border border-brandGreen/45 px-3.5 py-1.5 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.35)] flex flex-col items-center justify-center z-20 min-w-[110px] md:min-w-[130px] pointer-events-none">
              <h3 className="font-serif text-[10px] md:text-[11.5px] text-white font-bold uppercase tracking-widest leading-none">
                SNEHA S
              </h3>
              <p className="text-[7px] md:text-[8px] font-mono text-brandMint tracking-widest mt-1 uppercase font-bold">
                AMC &bull; BLR
              </p>
            </div>
          </motion.div>

          {/* Stats Grid - Horizontal 3-columns row on mobile & desktop */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="grid grid-cols-3 gap-2 md:gap-3.5 w-full max-w-[300px] md:max-w-[360px]"
          >
            {[
              { num: "10", label: "PROJECTS" },
              { num: "6", label: "CERTS" },
              { num: "100K+", label: "YT VIEWS" }
            ].map((stat, idx) => (
              <div
                key={idx}
                className="glass rounded-xl px-2 py-2.5 md:px-4 md:py-3 border border-brandGreen/10 flex flex-col justify-center items-center md:items-start relative group transition-all duration-300 glass-touch-effect interactive-element"
              >
                <div className="absolute top-1.5 right-1.5 w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-brandGreen/10 group-hover:bg-brandMint transition-colors duration-300" />
                <span className="text-lg md:text-3xl font-bold font-mono text-brandGreen tracking-tight">
                  {stat.num}
                </span>
                <span className="text-[7px] md:text-[10px] font-mono text-white/40 font-bold tracking-widest mt-0.5 text-center md:text-left uppercase">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
