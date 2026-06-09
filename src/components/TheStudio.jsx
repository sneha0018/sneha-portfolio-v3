import React from "react";
import { motion } from "framer-motion";

const TheStudio = () => {
  return (
    <div className="w-full h-full flex flex-col justify-start md:justify-center px-4 md:px-12 max-w-7xl mx-auto pt-20 md:pt-24 pb-28 md:pb-12 text-left relative z-10 overflow-y-auto no-scrollbar">
      
      {/* Chapter Title Block */}
      <div className="flex items-center gap-4 mb-4 md:mb-10">
        <span className="text-6xl md:text-8xl font-serif font-light text-brandGreen/25 tracking-tight">
          01
        </span>
        <div className="flex flex-col">
          <span className="text-[10px] font-mono tracking-widest text-brandMint uppercase font-bold">CHAPTER</span>
          <span className="text-2xl md:text-4xl font-serif text-white tracking-wide">The Studio</span>
        </div>
        <div className="flex-1 h-[1px] bg-brandGreen/10 ml-4 hidden md:block" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
        {/* Left Side: Quotes, Biography, Education */}
        <div className="lg:col-span-7 flex flex-col gap-6 md:gap-8">
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-lg md:text-3.5xl font-serif font-normal text-white leading-relaxed"
          >
            "I build things that live in the cloud and learn from data — while teaching others to do the same."
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="space-y-3 text-xs md:text-base text-white/60 leading-relaxed font-sans"
          >
            <p>
              Computer Science Engineering student at AMC Engineering College, Bangalore, currently in my 7th semester with a CGPA above 8.0. My journey spans cloud infrastructure, machine learning, full-stack development, and content creation.
            </p>
            <p>
              I run <span className="text-brandMint italic font-semibold">Logic LaunchPoint</span> — a growing tech education channel on YouTube and Instagram where I demystify programming and AI tools for learners. One of my YouTube Shorts crossed 100K+ views.
            </p>
          </motion.div>

          {/* Education Box */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="glass rounded-xl p-4 md:p-5 border border-brandGreen/10 flex justify-between items-center relative overflow-hidden group hover:border-brandGreen/20 transition-all duration-300"
          >
            <div className="space-y-1">
              <span className="text-[8px] md:text-[9px] font-mono font-bold tracking-widest text-white/40 uppercase block">EDUCATION</span>
              <h4 className="font-serif text-sm md:text-lg text-white font-semibold leading-tight">
                AMC Engineering College
              </h4>
              <p className="text-[10px] md:text-xs text-white/50">
                B.E Computer Science Engineering • Bangalore
              </p>
              <p className="text-[10px] md:text-xs font-mono text-brandGreen">
                7th Semester • 2021-2025
              </p>
            </div>
            
            <div className="text-right flex flex-col items-end shrink-0 pl-3 md:pl-4">
              <span className="text-2xl md:text-4.5xl font-bold font-mono text-brandGreen tracking-tight">8+</span>
              <span className="text-[7.5px] md:text-[8px] font-mono tracking-widest text-white/40 uppercase font-bold">CGPA</span>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Three Vertical Badges */}
        <div className="lg:col-span-5 flex flex-col gap-3 md:gap-4 w-full">
          {[
            {
              title: "Cloud Architect in Training",
              desc: "Deploying on AWS, learning infrastructure-as-code, and building resilient distributed systems.",
              icon: (
                <svg className="w-6 h-6 text-brandGreen animate-[spin_8s_linear_infinite]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="9" strokeDasharray="6 3" />
                </svg>
              )
            },
            {
              title: "ML & AI Explorer",
              desc: "Building real models — from regression to neural networks — with hands-on internship and project experience.",
              icon: (
                <svg className="w-6 h-6 text-brandGreen" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L2 12l10 10 10-10L12 2z" />
                  <circle cx="12" cy="12" r="2" fill="currentColor" />
                </svg>
              )
            },
            {
              title: "Content Educator",
              desc: "Logic LaunchPoint reaches thousands. Making complex tech simple — one short-form video at a time.",
              icon: (
                <svg className="w-6 h-6 text-brandGreen" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="8" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="12" cy="12" r="1.5" fill="currentColor" />
                </svg>
              )
            }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 * idx, duration: 0.6 }}
              className="glass rounded-xl p-4 md:p-5 border border-brandGreen/10 flex gap-3 md:gap-4 hover:border-brandGreen/35 transition-all duration-300 relative group"
            >
              {/* Outer top-right glow */}
              <div className="absolute top-0 right-0 w-2 h-2 rounded-bl-lg bg-brandGreen/10 group-hover:bg-brandMint transition-all duration-300" />
              
              <div className="flex items-start shrink-0 pt-0.5">
                <div className="w-9 h-9 md:w-10 md:h-10 rounded-lg bg-brandGreen/5 border border-brandGreen/25 flex items-center justify-center">
                  {item.icon}
                </div>
              </div>
              
              <div className="flex flex-col text-left">
                <h4 className="font-serif text-xs md:text-base text-white font-semibold tracking-wide mb-1 leading-snug group-hover:text-brandMint transition-colors duration-200">
                  {item.title}
                </h4>
                <p className="text-[10px] md:text-xs text-white/50 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TheStudio;
