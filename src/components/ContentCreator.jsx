import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { Radio, Play, Users, Eye, TrendingUp } from "lucide-react";
import { FaYoutube, FaInstagram } from "react-icons/fa6";

const ContentCreator = () => {
  // Count-up helper component for stats
  const CountUp = ({ to, suffix = "", duration = 2 }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      let isMounted = true;
      const controls = animate(0, to, {
        duration: duration,
        onUpdate: (value) => {
          if (isMounted) setCount(Math.floor(value));
        },
      });
      return () => {
        controls.stop();
        isMounted = false;
      };
    }, [to, duration]);

    return (
      <span>
        {count.toLocaleString()}
        {suffix}
      </span>
    );
  };

  const channelTopics = [
    "Programming Tutorials",
    "AI Tools & Reviews",
    "Latest Technology Trends",
    "Self-Learning & Career Tips",
  ];

  const highlights = [
    "Growing Student Learning Community",
    "Tech & Coding Content Creator",
    "Educational Shorts & Reels",
    "Reached 100K+ views on a YouTube Short",
    "Consistent Educational Content Releases",
  ];

  return (
    <section
      id="creator"
      className="py-24 px-4 md:px-12 max-w-7xl mx-auto border-t border-black/5 dark:border-white/5 relative"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-brandOrange/5 blur-[120px] pointer-events-none" />

      {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="text-xs font-mono font-bold tracking-widest text-brandOrange uppercase mb-3">
          // Digital content creations
        </h2>
        <h3 className="text-3xl md:text-5xl font-extrabold tracking-tight">
          Logic{" "}
          <span className="bg-gradient-to-r from-white to-brandOrange bg-clip-text text-transparent">
            LaunchPoint
          </span>
        </h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
        {/* Left Creator Info Column */}
        <div className="lg:col-span-6 text-left flex flex-col justify-between">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl p-8 border-black/5 dark:border-white/5 flex-1 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-red-500/20 bg-red-500/5 w-fit mb-6">
                <Radio className="text-red-500 animate-pulse" size={14} />
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-red-500">
                  Creator Channel Active
                </span>
              </div>

              <h4 className="text-2xl font-bold font-sans mb-4">
                Inspiring Learners Through Visual Content
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-600 dark:text-white/70 mb-6 leading-relaxed">
                Logic LaunchPoint is an educational digital channel. I target
                sharing technical concepts, programming hacks, software tools,
                and coding career advice to simplify complexities for students.
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {channelTopics.map((topic, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-mono uppercase tracking-wider font-bold bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 px-3 py-1.5 rounded-lg text-slate-600 dark:text-slate-600 dark:text-white/70"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mt-6">
              <a
                href="https://youtube.com/@logiclaunchpoint"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-mono font-bold text-xs uppercase tracking-widest px-6 py-4 rounded-xl shadow-[0_4px_15px_rgba(220,38,38,0.25)] hover:shadow-[0_4px_25px_rgba(220,38,38,0.4)] transition-all duration-300 transform hover:-translate-y-0.5 interactive-element"
              >
                <FaYoutube size={16} />
                Subscribe YouTube
              </a>

              <a
                href="https://www.instagram.com/logic_launchpoint"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-white font-mono font-bold text-xs uppercase tracking-widest px-6 py-4 rounded-xl hover:bg-black/10 dark:bg-white/10 transition-all duration-300 transform hover:-translate-y-0.5 interactive-element"
              >
                <FaInstagram size={16} />
                Follow Instagram
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Dashboard Stats Column */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          {/* Main Counter Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="glass rounded-2xl p-6 border-black/5 dark:border-white/5 text-left relative overflow-hidden"
          >
            {/* Grid Line Accents */}
            <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

            <div className="relative z-10">
              <span className="text-[10px] font-mono text-slate-400 dark:text-slate-400 dark:text-white/40 uppercase tracking-widest font-bold">
                Viral Milestone Achievement
              </span>
              <div className="text-4xl md:text-5xl font-extrabold font-mono text-brandOrange text-glow-orange mt-2 flex items-baseline gap-2">
                <CountUp to={100000} suffix="+" />
                <span className="text-lg font-sans text-slate-600 dark:text-slate-600 dark:text-white/70 font-medium">
                  Views
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-500 dark:text-white/60 text-slate-500 dark:text-slate-500 dark:text-white/50 mt-3 leading-relaxed">
                Reached a milestone of 100K+ views on a single YouTube Short,
                highlighting high user retention and educational value.
              </p>
            </div>
          </motion.div>

          {/* Highlights checklist Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="glass rounded-2xl p-6 border-black/5 dark:border-white/5 text-left flex-1"
          >
            <h5 className="text-sm font-mono text-slate-400 dark:text-slate-400 dark:text-white/40 uppercase tracking-widest font-bold mb-4">
              Channel Highlights
            </h5>

            <div className="space-y-4">
              {highlights.map((h, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-lg bg-brandOrange/10 border border-brandOrange/25 flex items-center justify-center shrink-0">
                    <Play
                      className="text-brandOrange fill-brandOrange"
                      size={10}
                    />
                  </div>
                  <span className="text-sm text-slate-800 dark:text-slate-800 dark:text-white/80">
                    {h}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContentCreator;
