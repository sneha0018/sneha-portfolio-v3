import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, ShieldCheck, X, Calendar, Landmark, Eye } from "lucide-react";

const Certifications = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  const certData = [
    {
      id: 1,
      title: "Machine Learning Internship Certificate",
      issuer: "Prinston Smart Engineers",
      date: "August 2024",
      details:
        "Validated completion of intensive ML training, including statistical modeling, neural operations, regression testing, and data preprocessing methodologies.",
      credentialId: "PSE-ML-2024-8891",
    },
    {
      id: 2,
      title: "Accenture Developer & Technology Job Simulation",
      issuer: "Forage / Accenture",
      date: "April 2024",
      details:
        "Completed practical tasks modeled on actual Accenture workflows: system design reviews, API documentation setups, backend coding paradigms, and project deployment strategies.",
      credentialId: "FOR-ACC-9921-DTJS",
    },
    {
      id: 3,
      title: "Career Essentials in Generative AI",
      issuer: "Microsoft & LinkedIn",
      date: "January 2024",
      details:
        "Focused on foundational concepts of neural transformers, prompt mechanics, LLM safety measures, and strategic implementation paths of AI assistants.",
      credentialId: "MSLI-GENAI-7821-2",
    },
    {
      id: 4,
      title: "Python & Django Full Stack Bootcamp",
      issuer: "Udemy Academic Program",
      date: "November 2023",
      details:
        "Full-stack course validating core Python, advanced Django MVC architectures, templates, object-relational mapping database integrations, and REST APIs.",
      credentialId: "UDE-PYDJ-BCOMP-8911",
    },
    {
      id: 5,
      title: "Introduction to Machine Learning",
      issuer: "NPTEL / IIT Madras",
      date: "October 2023",
      details:
        "Rigorous academic certification in ML foundations covering linear models, support vector machines, neural backpropagation, decision trees, and cluster models.",
      credentialId: "NPTEL-CS-IITM-2023-45",
    },
    {
      id: 6,
      title: "AWS Cloud Practitioner Essentials",
      issuer: "Amazon Web Services (AWS)",
      date: "September 2023",
      details:
        "Demonstrates thorough foundational knowledge of cloud billing, security parameters, VPC routing architectures, IAM access definitions, and core EC2/S3 platforms.",
      credentialId: "AWS-CLF-C01-PRACT-901",
    },
  ];

  return (
    <section
      id="certifications"
      className="py-24 px-4 md:px-12 max-w-7xl mx-auto border-t border-black/5 dark:border-white/5 relative"
    >
      <div className="absolute top-1/4 left-1/4 w-[250px] h-[250px] rounded-full bg-brandOrange/5 blur-[90px] pointer-events-none" />

      {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="text-xs font-mono font-bold tracking-widest text-brandOrange uppercase mb-3">
          // Academic credentials
        </h2>
        <h3 className="text-3xl md:text-5xl font-extrabold tracking-tight">
          Certifications &{" "}
          <span className="bg-gradient-to-r from-white to-brandOrange bg-clip-text text-transparent">
            Badges
          </span>
        </h3>
      </div>

      {/* Certifications Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certData.map((cert, idx) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.08, duration: 0.5 }}
            onClick={() => setSelectedCert(cert)}
            className="glass rounded-2xl p-6 border-black/5 dark:border-white/5 hover:border-brandOrange/35 hover:shadow-[0_0_15px_rgba(255,87,34,0.1)] transition-all duration-300 flex flex-col justify-between cursor-pointer group relative overflow-hidden"
          >
            {/* Top right floating circle dot indicator */}
            <div className="absolute top-3 right-3 flex items-center justify-center">
              <span className="w-2.5 h-2.5 rounded-full bg-brandOrange/30 group-hover:bg-brandOrange group-hover:scale-125 transition-all duration-300" />
            </div>

            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 bg-brandOrange/15 border border-brandOrange/25 rounded-xl">
                  <Award className="text-brandOrange" size={20} />
                </div>
                <span className="text-[10px] font-mono text-slate-500 dark:text-slate-500 dark:text-white/50 tracking-wider uppercase font-bold">
                  Verified Badge
                </span>
              </div>

              <h4 className="text-lg font-bold font-sans text-left text-glow-white mb-2 leading-snug group-hover:text-brandOrange transition-colors duration-200">
                {cert.title}
              </h4>
            </div>

            <div className="mt-8 pt-4 border-t border-black/5 dark:border-white/5 flex justify-between items-center text-xs text-slate-500 dark:text-white/55">
              <span className="font-mono">{cert.issuer}</span>
              <span className="flex items-center gap-1 text-brandOrange font-bold group-hover:underline">
                <Eye size={13} /> View Code
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Detail Modal Popup */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-white/80 dark:bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="glass max-w-xl w-full rounded-2xl p-8 border-brandOrange/40 shadow-2xl relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 p-2 rounded-lg bg-black/5 dark:bg-white/5 hover:bg-brandOrange/20 hover:text-brandOrange transition-colors duration-200 interactive-element"
              >
                <X size={18} />
              </button>

              <div className="flex items-center gap-3.5 mb-6">
                <div className="p-3 bg-brandOrange/20 border border-brandOrange/35 rounded-xl text-brandOrange">
                  <ShieldCheck size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-sans text-left text-glow-white leading-tight">
                    {selectedCert.title}
                  </h3>
                  <p className="text-xs font-mono text-brandOrange mt-1 uppercase tracking-wider">
                    Official Certification
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-left border-y border-black/10 dark:border-white/10 py-6 mb-6">
                <div className="flex items-center gap-2.5 text-sm">
                  <Landmark
                    size={15}
                    className="text-slate-400 dark:text-slate-400 dark:text-white/40"
                  />
                  <span className="font-mono text-slate-500 dark:text-slate-500 dark:text-white/50">
                    Issuing Body:
                  </span>
                  <span className="font-bold text-white/85">
                    {selectedCert.issuer}
                  </span>
                </div>

                <div className="flex items-center gap-2.5 text-sm">
                  <Calendar
                    size={15}
                    className="text-slate-400 dark:text-slate-400 dark:text-white/40"
                  />
                  <span className="font-mono text-slate-500 dark:text-slate-500 dark:text-white/50">
                    Date Earned:
                  </span>
                  <span className="font-bold text-white/85">
                    {selectedCert.date}
                  </span>
                </div>

                <div className="flex items-start gap-2.5 text-sm">
                  <div className="font-mono text-slate-500 dark:text-slate-500 dark:text-white/50 mt-0.5 whitespace-nowrap">
                    Description:
                  </div>
                  <p className="text-slate-600 dark:text-slate-600 dark:text-white/70 leading-relaxed text-xs">
                    {selectedCert.details}
                  </p>
                </div>
              </div>

              <div className="flex justify-between items-center bg-brandOrange/5 border border-brandOrange/20 rounded-xl px-4 py-3 text-xs font-mono">
                <span className="text-slate-400 dark:text-slate-400 dark:text-white/40">
                  Credential ID:
                </span>
                <span className="text-brandOrange font-bold select-all">
                  {selectedCert.credentialId}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certifications;
