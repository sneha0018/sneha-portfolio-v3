import React from "react";
import { motion } from "framer-motion";
import { Terminal, CheckCircle, Flame, BarChart2 } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

const Leetcode = () => {
  const codeSnippet = `// Daily Challenge: Two Sum Solution
class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> numMap;
        for (int i = 0; i < nums.size(); i++) {
            int complement = target - nums[i];
            if (numMap.count(complement)) {
                return {numMap[complement], i};
            }
            numMap[nums[i]] = i;
        }
        return {}; // No solution found
    }
};`;

  const stats = [
    {
      label: "Solved Problems",
      value: "180+",
      icon: <CheckCircle className="text-emerald-500" size={18} />,
    },
    {
      label: "Max Active Streak",
      value: "35 Days",
      icon: <Flame className="text-orange-500" size={18} />,
    },
    {
      label: "Primary Language",
      value: "Python",
      icon: <Terminal className="text-blue-500" size={18} />,
    },
    {
      label: "Submissions Ratio",
      value: "78%",
      icon: <BarChart2 className="text-violet-500" size={18} />,
    },
  ];

  return (
    <section
      id="leetcode"
      className="py-24 px-4 md:px-12 max-w-7xl mx-auto border-t border-black/5 dark:border-white/5 relative"
    >
      <div className="absolute top-1/3 left-10 w-[200px] h-[200px] rounded-full bg-brandOrange/5 blur-[90px] pointer-events-none" />

      {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="text-xs font-mono font-bold tracking-widest text-brandOrange uppercase mb-3">
          // Problem solving dashboard
        </h2>
        <h3 className="text-3xl md:text-5xl font-extrabold tracking-tight">
          DSA Journey &{" "}
          <span className="bg-gradient-to-r from-white to-brandOrange bg-clip-text text-transparent">
            Leetcode
          </span>
        </h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
        {/* Stats Column */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl p-6 border-black/5 dark:border-white/5 text-left flex-1"
          >
            <h4 className="text-lg font-bold font-sans tracking-wide mb-2 text-glow-white">
              Data Structures & Algorithms
            </h4>
            <p className="text-sm text-slate-500 dark:text-white/60 mb-8 leading-relaxed">
              Consistently sharpening analytical thinking by tackling daily
              computational challenges. Building solid foundations in Recursion,
              Trees, Graphs, Sorting algorithms, and Dynamic Programming.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl p-4 flex flex-col justify-between h-24"
                >
                  <div className="flex justify-between items-center text-slate-500 dark:text-slate-500 dark:text-white/50">
                    <span className="text-[10px] font-mono uppercase tracking-wider font-bold">
                      {stat.label}
                    </span>
                    {stat.icon}
                  </div>
                  <div className="text-xl font-bold font-mono text-white text-glow-white mt-2">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>

            <a
              href="https://github.com/sneha0018/leetcode_solutions.git"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-white font-mono font-bold text-xs uppercase tracking-widest py-4 rounded-xl hover:bg-brandOrange hover:border-brandOrange hover:shadow-[0_0_15px_rgba(255,87,34,0.35)] transition-all duration-300 interactive-element"
            >
              <FaGithub size={16} />
              Verify Leetcode Solutions Repo
            </a>
          </motion.div>
        </div>

        {/* Mock IDE Code Editor Column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl border-black/5 dark:border-white/5 overflow-hidden flex flex-col h-full text-left"
          >
            {/* Window bar */}
            <div className="bg-black/50 px-4 py-3 border-b border-black/5 dark:border-white/5 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="text-[10px] font-mono text-slate-400 dark:text-slate-400 dark:text-white/40 ml-4 font-bold uppercase tracking-wider">
                  Solution.cpp • Leetcode
                </span>
              </div>
              <span className="text-[9px] font-mono text-brandOrange font-bold">
                C++ 17
              </span>
            </div>

            {/* Code container */}
            <div className="p-6 font-mono text-xs md:text-sm bg-black/40 overflow-x-auto flex-1 leading-relaxed no-scrollbar">
              <pre className="text-slate-700 dark:text-white/80">
                <code>
                  {codeSnippet.split("\n").map((line, idx) => (
                    <div key={idx} className="flex">
                      <span className="text-slate-300 dark:text-white/20 select-none w-8 text-right pr-4 border-r border-black/5 dark:border-white/5 mr-4 font-mono">
                        {idx + 1}
                      </span>
                      <span>
                        {/* Simple syntax highlight styles */}
                        {line.includes("class") ||
                        line.includes("public:") ||
                        line.includes("vector") ||
                        line.includes("int") ||
                        line.includes("for") ||
                        line.includes("if") ||
                        line.includes("return")
                          ? line.split(" ").map((word, wordIdx) => {
                              if (
                                [
                                  "class",
                                  "vector",
                                  "int",
                                  "for",
                                  "if",
                                  "return",
                                  "unordered_map",
                                ].includes(word.replace(/<.*>|&|;/g, ""))
                              ) {
                                return (
                                  <span
                                    key={wordIdx}
                                    className="text-brandOrange font-bold"
                                  >
                                    {word}{" "}
                                  </span>
                                );
                              }
                              if (word.includes("//")) {
                                return (
                                  <span
                                    key={wordIdx}
                                    className="text-slate-400/55 dark:text-white/30 italic"
                                  >
                                    {word}{" "}
                                  </span>
                                );
                              }
                              return word + " ";
                            })
                          : line}
                      </span>
                    </div>
                  ))}
                </code>
              </pre>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Leetcode;
