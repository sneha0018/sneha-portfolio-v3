import React from "react";
import { motion } from "framer-motion";

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming",
      skills: [
        { name: "Python", level: 90 },
        { name: "Java", level: 75 },
      ],
    },
    {
      title: "Frontend Development",
      skills: [
        { name: "React.js", level: 85 },
        { name: "JavaScript", level: 88 },
        { name: "HTML & CSS", level: 92 },
      ],
    },
    {
      title: "Cloud & Infrastructure",
      skills: [
        { name: "AWS Cloud Services", level: 80 },
        { name: "DevOps Tools (Docker, CI/CD)", level: 65 },
      ],
    },
    {
      title: "Databases",
      skills: [
        { name: "MongoDB", level: 82 },
        { name: "MySQL", level: 85 },
      ],
    },
    {
      title: "Tools & Utilities",
      skills: [
        { name: "Git & GitHub", level: 90 },
        { name: "VS Code IDE", level: 95 },
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="py-24 px-4 md:px-12 max-w-7xl mx-auto border-t border-black/5 dark:border-white/5 relative"
    >
      {/* Background Glow */}
      <div className="absolute bottom-1/4 right-5 w-[200px] h-[200px] rounded-full bg-brandOrange/5 blur-[90px] pointer-events-none" />

      {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="text-xs font-mono font-bold tracking-widest text-brandOrange uppercase mb-3">
          // Technology stack
        </h2>
        <h3 className="text-3xl md:text-5xl font-extrabold tracking-tight">
          Skills &{" "}
          <span className="bg-gradient-to-r from-white to-brandOrange bg-clip-text text-transparent">
            Competencies
          </span>
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skillCategories.map((category, catIdx) => (
          <motion.div
            key={catIdx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: catIdx * 0.1, duration: 0.6 }}
            className="glass rounded-2xl p-6 border-black/5 dark:border-white/5 hover:border-brandOrange/25 hover:shadow-[0_0_20px_rgba(255,87,34,0.08)] transition-all duration-300 relative overflow-hidden group"
          >
            {/* Background design accents */}
            <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-brandOrange/30 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

            <h4 className="text-lg font-bold font-sans tracking-wide mb-6 uppercase text-glow-white border-b border-black/10 dark:border-white/10 pb-3 flex justify-between items-center">
              <span>{category.title}</span>
              <span className="text-xs font-mono text-brandOrange">
                /0{catIdx + 1}
              </span>
            </h4>

            <div className="space-y-6">
              {category.skills.map((skill, skillIdx) => (
                <div key={skillIdx} className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-mono text-slate-800 dark:text-white/80 font-medium">
                      {skill.name}
                    </span>
                    <span className="font-mono text-brandOrange font-bold">
                      {skill.level}%
                    </span>
                  </div>

                  {/* Skill level progress bar outer */}
                  <div className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-full h-2 overflow-hidden relative">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-brandOrange to-brandAmber shadow-[0_0_8px_#ff5722]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
