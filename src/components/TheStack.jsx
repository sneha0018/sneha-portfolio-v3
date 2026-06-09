import React from "react";
import { motion } from "framer-motion";

const TheStack = () => {
  const skillGroups = [
    {
      title: "LANGUAGE",
      skills: [
        { name: "PYTHON", level: 85 },
        { name: "JAVA", level: 70 }
      ]
    },
    {
      title: "FRONTEND",
      skills: [
        { name: "REACT", level: 78 },
        { name: "JAVASCRIPT", level: 82 },
        { name: "HTML/CSS", level: 92 }
      ]
    },
    {
      title: "CLOUD",
      skills: [
        { name: "AWS", level: 72 },
        { name: "DEVOPS", level: 60 }
      ]
    },
    {
      title: "DATABASE",
      skills: [
        { name: "MONGODB", level: 75 },
        { name: "MYSQL", level: 70 }
      ]
    }
  ];

  const tools = [
    "GITHUB",
    "VS CODE",
    "JUPYTER",
    "POSTMAN",
    "LINUX",
    "FIGMA",
    "DOCKER (LEARNING)",
    "GIT"
  ];

  return (
    <div className="w-full h-full flex flex-col justify-start md:justify-center px-4 md:px-12 max-w-7xl mx-auto pt-20 md:pt-24 pb-28 md:pb-12 text-left relative z-10 overflow-y-auto no-scrollbar">
      
      {/* Chapter Title Block */}
      <div className="flex items-center gap-4 mb-4 md:mb-8 shrink-0">
        <span className="text-6xl md:text-8xl font-serif font-light text-brandGreen/25 tracking-tight">
          02
        </span>
        <div className="flex flex-col">
          <span className="text-[10px] font-mono tracking-widest text-brandMint uppercase font-bold">CHAPTER</span>
          <span className="text-2xl md:text-4xl font-serif text-white tracking-wide">The Stack</span>
        </div>
        <div className="flex-1 h-[1px] bg-brandGreen/10 ml-4 hidden md:block" />
      </div>

      {/* 2x2 Grid for Skill Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl w-full mb-8 md:mb-10">
        {skillGroups.map((group, groupIdx) => (
          <motion.div
            key={groupIdx}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * groupIdx, duration: 0.5 }}
            className="glass rounded-xl p-6 border border-brandGreen/10 hover:border-brandGreen/25 transition-all duration-300 relative group flex flex-col justify-between"
          >
            {/* Top Right Bullet Dot indicator */}
            <div className="absolute top-4 right-4 flex items-center justify-center">
              <span className="w-4 h-4 rounded-full border border-brandGreen/35 bg-[#020804] flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-brandMint animate-[pulse_2s_infinite]" />
              </span>
            </div>

            {/* Header */}
            <h4 className="text-[10px] font-mono font-bold tracking-widest text-brandMint uppercase mb-6">
              {group.title}
            </h4>

            {/* Skills Bars */}
            <div className="space-y-5">
              {group.skills.map((skill, skillIdx) => (
                <div key={skillIdx} className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-mono font-semibold tracking-wider text-white/80">
                    <span>{skill.name}</span>
                    <span className="text-brandMint">{skill.level}%</span>
                  </div>

                  {/* High Fidelity thin progress line */}
                  <div className="w-full bg-white/5 h-[1.5px] rounded-full overflow-hidden relative">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                      className="h-full bg-brandGreen shadow-[0_0_8px_#10b981]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom Tools & Environment panel */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="w-full max-w-5xl"
      >
        <span className="text-[10px] font-mono font-bold tracking-widest text-white/40 uppercase block mb-4">
          TOOLS & ENVIRONMENT
        </span>
        <div className="flex flex-wrap gap-2.5">
          {tools.map((tool, idx) => (
            <span
              key={idx}
              className="px-4 py-2 border border-brandGreen/10 bg-white/5 hover:border-brandGreen/25 text-white/70 hover:text-brandMint font-mono text-[10px] font-bold tracking-wider rounded-lg transition-all duration-300 uppercase cursor-default"
            >
              {tool}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default TheStack;
