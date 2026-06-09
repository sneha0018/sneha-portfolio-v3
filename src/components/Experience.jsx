import React from "react";
import { motion } from "framer-motion";
import { Briefcase, CheckCircle2 } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      role: "Machine Learning Intern",
      company: "Prinston Smart Engineers",
      period: "June 2024 - August 2024",
      description:
        "Acquired practical engineering exposure focused on statistical data modelling, neural pipelines, and predictive algorithms.",
      highlights: [
        "Model Building: Constructed regression, random forest, and classifier models to analyze statistical trends.",
        "Data Handling: Explored preprocessing techniques including scaling, anomaly detection, imputations, and normalization.",
        "ML Concepts: Deepened knowledge in supervised/unsupervised learning methodologies, gradient descents, and cost functions.",
        "Project Deployment: Managed pipeline structures for testing accuracy and exporting model artifacts.",
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="py-24 px-4 md:px-12 max-w-7xl mx-auto border-t border-black/5 dark:border-white/5 relative"
    >
      <div className="absolute top-10 right-10 w-[200px] h-[200px] rounded-full bg-brandOrange/5 blur-[100px] pointer-events-none" />

      {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="text-xs font-mono font-bold tracking-widest text-brandOrange uppercase mb-3">
          // Professional path
        </h2>
        <h3 className="text-3xl md:text-5xl font-extrabold tracking-tight">
          Work &{" "}
          <span className="bg-gradient-to-r from-white to-brandOrange bg-clip-text text-transparent">
            Internships
          </span>
        </h3>
      </div>

      <div className="max-w-3xl mx-auto">
        <div className="relative border-l border-brandOrange/35 pl-8 md:pl-12 space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              {/* Chronological timeline node */}
              <div className="absolute -left-[49px] md:-left-[65px] top-1.5 w-10 h-10 rounded-full glass border border-brandOrange/45 flex items-center justify-center bg-black shadow-[0_0_12px_rgba(255,87,34,0.2)]">
                <Briefcase className="text-brandOrange" size={16} />
              </div>

              <div className="glass rounded-2xl p-8 border-brandOrange/20 hover:border-brandOrange/35 transition-all duration-300 relative overflow-hidden">
                <div className="flex flex-wrap justify-between items-start gap-4 mb-4 pb-4 border-b border-black/5 dark:border-white/5">
                  <div>
                    <h4 className="text-xl font-bold font-sans tracking-wide text-glow-white">
                      {exp.role}
                    </h4>
                    <div className="text-sm font-mono text-brandOrange font-bold mt-1">
                      {exp.company}
                    </div>
                  </div>
                  <span className="text-xs font-mono text-slate-500 dark:text-white/50 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 px-3 py-1.5 rounded-full uppercase tracking-wider">
                    {exp.period}
                  </span>
                </div>

                <p className="text-sm text-slate-700 dark:text-white/75 mb-6 leading-relaxed text-left">
                  {exp.description}
                </p>

                {/* Checklist points */}
                <div className="space-y-4 text-left">
                  {exp.highlights.map((hl, hlIdx) => (
                    <div key={hlIdx} className="flex items-start gap-3">
                      <CheckCircle2
                        className="text-brandOrange mt-0.5 shrink-0"
                        size={16}
                      />
                      <span className="text-sm text-slate-600 dark:text-white/70">
                        {hl}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
