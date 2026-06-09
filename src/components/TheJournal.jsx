import React from "react";
import { motion } from "framer-motion";

const TheJournal = () => {
  const experiences = [
    {
      period: "INTERNSHIP - 2024",
      title: "Machine Learning Intern",
      company: "Prinston Smart Engineers",
      desc: "Worked on end-to-end ML pipelines — data preprocessing, feature engineering, model training & evaluation. Explored neural architectures and deployment patterns.",
      tags: ["PYTHON", "SCIKIT-LEARN", "NEURAL NETS", "PANDAS", "DATA PIPELINE"]
    },
    {
      period: "ONGOING - 2023 -",
      title: "Content Creator",
      company: "Logic LaunchPoint • YouTube & Instagram",
      desc: "Logic LaunchPoint • YouTube & Instagram",
      stats: { num: "100K+", label: "VIEWS ON A SHORT" },
      tags: ["AI Tools", "Programming", "Tech Education", "Learning Tips"]
    }
  ];

  const certifications = [
    { title: "Machine Learning Internship", issuer: "PRINSTON SMART ENGINEERS", year: "2024" },
    { title: "Accenture Dev & Technology", issuer: "ACCENTURE JOB SIMULATION", year: "2024" },
    { title: "Career Essentials in GenAI", issuer: "MICROSOFT / LINKEDIN", year: "2024" },
    { title: "Python & Django Bootcamp", issuer: "UDEMY", year: "2023" },
    { title: "Introduction to ML", issuer: "KAGGLE", year: "2023" },
    { title: "AWS Cloud Practitioner", issuer: "AMAZON WEB SERVICES", year: "2024" }
  ];

  return (
    <div className="w-full h-full flex flex-col justify-start md:justify-center px-4 md:px-12 max-w-7xl mx-auto pt-20 md:pt-24 pb-28 md:pb-12 text-left relative z-10 overflow-y-auto no-scrollbar">
      
      {/* Chapter Title Block */}
      <div className="flex items-center gap-4 mb-4 md:mb-8 shrink-0">
        <span className="text-6xl md:text-8xl font-serif font-light text-brandGreen/25 tracking-tight">
          04
        </span>
        <div className="flex flex-col">
          <span className="text-[10px] font-mono tracking-widest text-brandMint uppercase font-bold">CHAPTER</span>
          <span className="text-2xl md:text-4xl font-serif text-white tracking-wide">The Journal</span>
        </div>
        <div className="flex-1 h-[1px] bg-brandGreen/10 ml-4 hidden md:block" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
        {/* Left Column - Experience */}
        <div className="lg:col-span-6 flex flex-col gap-6 text-left">
          <span className="text-[10px] font-mono font-bold tracking-widest text-white/40 uppercase block mb-2">
            EXPERIENCE
          </span>
          
          <div className="border-l border-brandGreen/20 pl-6 space-y-8 relative">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 * idx, duration: 0.6 }}
                className="relative"
              >
                {/* Timeline node */}
                <div className="absolute -left-[30px] top-1.5 w-3 h-3 rounded-full bg-brandMint shadow-[0_0_8px_#00f5d4] border border-[#020804]" />

                <div className="glass rounded-xl p-5 border border-brandGreen/10 hover:border-brandGreen/25 transition-all duration-300">
                  <span className="text-[9px] font-mono font-bold tracking-widest text-brandMint uppercase block mb-2">
                    {exp.period}
                  </span>
                  
                  <h4 className="text-lg md:text-xl font-serif font-normal text-white mb-0.5">
                    {exp.title}
                  </h4>
                  <p className="text-xs font-mono text-white/40 italic mb-4">
                    {exp.company}
                  </p>

                  {exp.stats ? (
                    <div className="flex items-center gap-3.5 my-4 bg-brandGreen/5 border border-brandGreen/10 rounded-lg p-3">
                      <span className="text-3xl font-extrabold font-mono text-brandGreen tracking-tight">
                        {exp.stats.num}
                      </span>
                      <span className="text-[9px] font-mono font-bold tracking-widest text-white/50 leading-snug">
                        {exp.stats.label}
                      </span>
                    </div>
                  ) : (
                    <p className="text-xs text-white/50 leading-relaxed mb-4">
                      {exp.desc}
                    </p>
                  )}

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {exp.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded bg-[#020804] border border-brandGreen/5 text-[9px] font-mono font-bold text-white/40"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Column - Certifications */}
        <div className="lg:col-span-6 flex flex-col gap-4 text-left">
          <span className="text-[10px] font-mono font-bold tracking-widest text-white/40 uppercase block mb-2">
            CERTIFICATIONS
          </span>
          
          <div className="flex flex-col gap-3 w-full">
            {certifications.map((cert, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * idx, duration: 0.5 }}
                className="glass rounded-xl px-5 py-3.5 border border-brandGreen/10 hover:border-brandGreen/25 transition-all duration-300 flex justify-between items-center relative group"
              >
                <div className="flex flex-col text-left max-w-[85%]">
                  <h4 className="font-serif text-sm text-white font-semibold leading-tight group-hover:text-brandMint transition-colors duration-200">
                    {cert.title}
                  </h4>
                  <span className="text-[9px] font-mono tracking-wider text-white/40 mt-1 uppercase">
                    {cert.issuer}
                  </span>
                </div>

                <div className="flex items-center gap-3 shrink-0 pl-3">
                  <span className="text-[10px] font-mono text-white/30 font-bold">{cert.year}</span>
                  <span className="w-2 h-2 rounded-full bg-brandGreen/30 group-hover:bg-brandMint group-hover:scale-125 transition-all duration-300" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TheJournal;
