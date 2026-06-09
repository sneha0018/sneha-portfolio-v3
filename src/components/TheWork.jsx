import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight, Zap, Trophy, Video } from "lucide-react";

const TheWork = () => {
  const projects = [
    {
      type: "WEB",
      title: "Habit Tracker",
      desc: "Daily habit management system. Full-stack with MongoDB, real-time streak tracking, deployed on Render.",
      year: "2024",
      image: "https://images.unsplash.com/photo-1484480974693-2ca0a72f3a4b?q=80&w=600&auto=format&fit=crop",
      icon: (
        <svg className="w-5 h-5 text-brandMint" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="5" fill="currentColor" />
        </svg>
      ),
      tags: ["PYTHON", "MONGODB", "JAVASCRIPT", "RENDER"],
      live: "https://habit-tracker-mlpz.onrender.com/",
      code: "https://github.com/sneha0018/Habit_tracker.git"
    },
    {
      type: "CLOUD",
      title: "Weather Station",
      desc: "Live weather dashboard via API integration. Serverless static site on AWS S3 with Flask microservice.",
      year: "2024",
      image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?q=80&w=600&auto=format&fit=crop",
      icon: (
        <svg className="w-5 h-5 text-brandMint" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2L2 12l10 10 10-10L12 2z" />
        </svg>
      ),
      tags: ["FLASK", "AWS S3", "WEATHER API", "PYTHON"],
      live: "http://weather-app-api123.s3-website.eu-north-1.amazonaws.com/",
      code: "https://github.com/sneha0018/weather_api.git"
    },
    {
      type: "AI & CLOUD",
      title: "HireSmart AI",
      desc: "FastAPI AI screening platform on AWS EC2. Integrates Postgres, role-based auth, resume matching, and automated SMTP.",
      year: "2024",
      image: "https://images.unsplash.com/photo-1589254065878-42c9da997008?q=80&w=600&auto=format&fit=crop",
      icon: (
        <svg className="w-5 h-5 text-brandMint" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      ),
      tags: ["FASTAPI", "POSTGRESQL", "AWS EC2", "SMTP", "SYSTEMD"],
      live: null,
      code: "https://github.com/sneha0018/HireSmart-AI-Resume-Screening.git"
    },
    {
      type: "PYTHON & DSA",
      title: "Trend Analyzer",
      desc: "DSA simulation tracking social keywords. Employs regex tokens, custom hashing, and search sort structures.",
      year: "2023",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop",
      icon: (
        <svg className="w-5 h-5 text-brandMint" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 3v18h18" />
          <path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3" />
        </svg>
      ),
      tags: ["PYTHON", "DSA", "HASHING", "REGEX", "SORTING"],
      live: null,
      code: "https://github.com/sneha0018/social-media-trend-analyzer.git"
    }
  ];

  return (
    <div className="w-full h-full flex flex-col justify-start md:justify-center px-4 md:px-12 max-w-7xl mx-auto pt-20 md:pt-24 pb-28 md:pb-12 text-left relative z-10 scanline-overlay overflow-y-auto no-scrollbar">
      
      {/* Laptop code image backdrop */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-[0.06] mix-blend-screen pointer-events-none z-0" 
        style={{ backgroundImage: `url('/images/project-bg.png')` }}
      />

      {/* Chapter Title Block */}
      <div className="flex items-center gap-4 mb-3 md:mb-6 relative z-10 shrink-0">
        <span className="text-5xl md:text-7xl font-serif font-light text-brandGreen/25 tracking-tight">
          03
        </span>
        <div className="flex flex-col">
          <span className="text-[10px] font-mono tracking-widest text-brandMint uppercase font-bold">CHAPTER</span>
          <span className="text-xl md:text-3.5xl font-serif text-white tracking-wide">The Work</span>
        </div>
        <div className="flex-1 h-[1px] bg-brandGreen/10 ml-4 hidden md:block" />
      </div>

      {/* 2x2 Compact Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-5xl mb-5 relative z-10">
        {projects.map((proj, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * idx, duration: 0.5 }}
            className="glass rounded-xl border border-brandGreen/10 p-4 md:p-5 flex flex-col justify-between gap-3 md:gap-3.5 glass-touch-effect relative group overflow-hidden"
          >
            {/* Project-specific high-quality background image */}
            <div
              style={{ backgroundImage: `url(${proj.image})` }}
              className="absolute inset-0 bg-cover bg-center transition-all duration-700 -z-10 filter grayscale group-hover:grayscale-0 scale-100 group-hover:scale-105 opacity-[0.06] group-hover:opacity-[0.25]"
            />
            {/* Subtle dark gradient overlay to keep text highly readable */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#020804] via-[#020804]/90 to-transparent -z-10 pointer-events-none" />

            {/* Header row: badge type and year */}
            <div className="flex justify-between items-center w-full">
              <span className="px-2 py-0.5 rounded border border-brandGreen/20 text-[8px] font-mono text-brandMint font-bold tracking-widest bg-brandGreen/5">
                {proj.type}
              </span>
              <span className="text-[9px] font-mono text-white/30">{proj.year}</span>
            </div>

            {/* Icon + Title */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-brandGreen/5 border border-brandGreen/25 flex items-center justify-center shrink-0">
                {proj.icon}
              </div>
              <h4 className="text-base md:text-lg font-serif font-normal text-white tracking-wide group-hover:text-brandMint transition-colors duration-200">
                {proj.title}
              </h4>
            </div>

            {/* Description */}
            <p className="text-xs text-white/55 leading-relaxed min-h-[44px]">
              {proj.desc}
            </p>

            {/* Tech Tags wrap */}
            <div className="flex flex-wrap gap-1">
              {proj.tags.map((tag, tagIdx) => (
                <span
                  key={tagIdx}
                  className="px-2 py-0.5 rounded bg-[#020804]/60 border border-brandGreen/5 text-[8px] font-mono font-bold text-white/40 group-hover:text-brandMint transition-colors duration-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2 mt-2 pt-3 border-t border-white/5 w-full">
              <a
                href={proj.code}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 rounded-lg border border-brandGreen/20 flex items-center justify-center gap-1.5 text-[9px] font-mono font-bold tracking-widest text-white/60 hover:text-brandMint btn-glow-morph interactive-element"
              >
                <ArrowRight size={11} />
                CODE
              </a>
              
              {proj.live && (
                <a
                  href={proj.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 rounded-lg border border-brandGreen/20 flex items-center justify-center gap-1.5 text-[9px] font-mono font-bold tracking-widest text-white/60 hover:text-brandMint btn-glow-morph interactive-element"
                >
                  <ArrowUpRight size={11} />
                  LIVE
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* LeetCode & Hackathon smaller boxes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.5 }}
          className="glass rounded-xl p-4 border border-brandGreen/10 flex items-center gap-3.5 glass-touch-effect relative group interactive-element"
        >
          <div className="w-8 h-8 rounded-lg bg-yellow-500/5 border border-yellow-500/20 flex items-center justify-center shrink-0">
            <Zap className="text-yellow-500" size={16} />
          </div>
          <div className="flex flex-col text-left">
            <h5 className="font-serif text-xs md:text-sm text-white font-semibold leading-tight">
              LeetCode Practice
            </h5>
            <p className="text-[10px] text-white/50">
              DSA solutions — consistent problem-solving journey
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="glass rounded-xl p-4 border border-brandGreen/10 flex items-center gap-3.5 glass-touch-effect relative group interactive-element"
        >
          <div className="w-8 h-8 rounded-lg bg-brandGreen/5 border border-brandGreen/20 flex items-center justify-center shrink-0">
            <Video className="text-brandMint" size={16} />
          </div>
          <div className="flex flex-col text-left">
            <h5 className="font-serif text-xs md:text-sm text-white font-semibold leading-tight">
              Logic LaunchPoint
            </h5>
            <p className="text-[10px] text-white/50">
              100K+ Views — Tech education content on YouTube & Instagram
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TheWork;
