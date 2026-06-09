import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Award, Layers, Cpu, Cloud, Terminal } from "lucide-react";

const About = () => {
  const timelineData = [
    {
      year: "2022 - Present",
      title: "B.E. Computer Science Engineering",
      institution: "AMC Engineering College, Bangalore",
      desc: "Currently in 7th Semester. Building deep knowledge in data structures, algorithms, databases, and software engineering. Maintaining a CGPA of 8+.",
      icon: <BookOpen className="text-brandOrange" size={18} />,
    },
    {
      year: "2024 (Summer)",
      title: "Machine Learning Internship",
      institution: "Prinston Smart Engineers",
      desc: "Focused on statistical modeling, algorithm tuning, and practical data handling tools. Acquired industry-relevant analytical methodologies.",
      icon: <Cpu className="text-brandOrange" size={18} />,
    },
    {
      year: "2024 - Present",
      title: "Logic LaunchPoint Creation",
      institution: "Self-Initiative / YouTube",
      desc: "Launched an educational community sharing technical shorts, tool reviews, and programming updates. Reached over 100K+ views on a single short.",
      icon: <Terminal className="text-brandOrange" size={18} />,
    },
  ];

  const cardsData = [
    {
      icon: <Cloud className="text-brandOrange" size={24} />,
      title: "Cloud Architectures",
      desc: "Passionate about designing and deploying scalable, fault-tolerant infrastructure using AWS platforms and DevOps principles.",
    },
    {
      icon: <Cpu className="text-brandOrange" size={24} />,
      title: "Artificial Intelligence",
      desc: "Building intelligent data modeling flows, fine-tuning neural behaviors, and utilizing AI-driven tools for optimized computation.",
    },
    {
      icon: <Layers className="text-brandOrange" size={24} />,
      title: "Full Stack Development",
      desc: "Developing fast, responsive client components coupled with secure database solutions (MongoDB, MySQL) and API routes.",
    },
  ];

  return (
    <section
      id="about"
      className="py-24 px-4 md:px-12 max-w-7xl mx-auto border-t border-black/5 dark:border-white/5 relative"
    >
      <div className="absolute top-1/3 left-10 w-[200px] h-[200px] rounded-full bg-brandOrange/5 blur-[90px] pointer-events-none" />

      {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="text-xs font-mono font-bold tracking-widest text-brandOrange uppercase mb-3">
          // About Me
        </h2>
        <h3 className="text-3xl md:text-5xl font-extrabold tracking-tight">
          Who is{" "}
          <span className="bg-gradient-to-r from-white to-brandOrange bg-clip-text text-transparent">
            Sneha S
          </span>
          ?
        </h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Biography Column */}
        <div className="lg:col-span-6 text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl p-8 border-brandOrange/25 relative overflow-hidden"
          >
            {/* Corner Tech Lines */}
            <div className="absolute top-0 right-0 w-8 h-[1px] bg-brandOrange" />
            <div className="absolute top-0 right-0 w-[1px] h-8 bg-brandOrange" />

            <h4 className="text-2xl font-bold font-sans mb-4">
              Aspiring Cloud & AI Engineer
            </h4>
            <p className="text-slate-600 dark:text-white/70 mb-6 leading-relaxed">
              I’m a Computer Science Engineering student currently in my 7th
              semester at AMC Engineering College, Bangalore. I’m deeply
              passionate about cloud computing architectures, AI/ML learning
              patterns, and DevOps integrations.
            </p>
            <p className="text-slate-600 dark:text-white/70 mb-8 leading-relaxed">
              My final career goal is to excel as a Cloud Engineer and AI/ML
              professional. I aim to construct modern digital systems that solve
              real-world complexities while creating open learning resources to
              empower the community.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-black/10 dark:border-white/10">
              <div>
                <div className="text-2xl font-extrabold text-brandOrange text-glow-orange">
                  8.0+
                </div>
                <div className="text-xs font-mono text-slate-500 dark:text-white/50 uppercase tracking-wider mt-1">
                  Current CGPA
                </div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-brandOrange text-glow-orange">
                  7th
                </div>
                <div className="text-xs font-mono text-slate-500 dark:text-white/50 uppercase tracking-wider mt-1">
                  Semester B.E
                </div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-brandOrange text-glow-orange">
                  Bangalore
                </div>
                <div className="text-xs font-mono text-slate-500 dark:text-white/50 uppercase tracking-wider mt-1">
                  Location
                </div>
              </div>
            </div>
          </motion.div>

          {/* Cards showcase */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            {cardsData.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="glass rounded-xl p-5 border-black/5 dark:border-white/5 hover:border-brandOrange/25 hover:shadow-[0_0_15px_rgba(255,87,34,0.08)] transition-all duration-300 flex flex-col justify-between"
              >
                <div className="mb-4">{card.icon}</div>
                <div>
                  <h5 className="font-bold text-sm uppercase font-sans tracking-wide mb-2">
                    {card.title}
                  </h5>
                  <p className="text-xs text-slate-500 dark:text-white/60 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Timeline Column */}
        <div className="lg:col-span-6 text-left">
          <div className="pl-4 md:pl-8 border-l border-brandOrange/30 space-y-10 relative">
            {timelineData.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.6 }}
                className="relative"
              >
                {/* Timeline node point */}
                <div className="absolute -left-[29px] md:-left-[45px] top-0 w-8 h-8 rounded-full glass border border-brandOrange/40 flex items-center justify-center bg-black shadow-[0_0_10px_rgba(255,87,34,0.15)]">
                  {item.icon}
                </div>

                <div className="glass rounded-2xl p-6 border-black/5 dark:border-white/5 hover:border-brandOrange/20 transition-all duration-300">
                  <div className="text-xs font-mono text-brandOrange font-bold uppercase tracking-wider mb-2">
                    {item.year}
                  </div>
                  <h4 className="text-lg font-bold font-sans text-glow-white mb-1">
                    {item.title}
                  </h4>
                  <div className="text-xs font-mono text-slate-500 dark:text-white/50 mb-3 uppercase tracking-wide">
                    {item.institution}
                  </div>
                  <p className="text-sm text-slate-500 dark:text-white/60 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
