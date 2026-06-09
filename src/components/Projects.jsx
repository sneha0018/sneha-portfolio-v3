import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Cloud, Cpu, BarChart2 } from "lucide-react";

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const projectsData = [
    {
      id: 1,
      title: "Habit Tracker Web App",
      category: "web",
      desc: "A gamified, high-octane productivity platform that turns habit building into streak-based routines. Designed with real-time statistics, monthly analytics grids, and dynamic completion histories.",
      tech: ["Python", "HTML5", "CSS3", "JavaScript", "MongoDB", "Render"],
      liveLink: "https://habit-tracker-mlpz.onrender.com/",
      gitLink: "https://github.com/sneha0018/Habit_tracker.git",
      icon: <Flame size={24} />,
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
      themeColor: "#ec4899", // Pink-500
      gradientEnd: "#f43f5e", // Rose-500
      glowColor: "rgba(236, 72, 153, 0.35)",
    },
    {
      id: 2,
      title: "Weather Forecast API",
      category: "cloud",
      desc: "A real-time meteorological intelligence platform leveraging dynamic API requests. Serves hyper-local live weather updates and interactive mapping, hosted securely on AWS infrastructure.",
      tech: [
        "Python",
        "Flask",
        "HTML5",
        "CSS3",
        "JavaScript",
        "Weather API",
        "AWS S3",
      ],
      liveLink:
        "http://weather-app-api123.s3-website.eu-north-1.amazonaws.com/",
      gitLink: "https://github.com/sneha0018/weather_api.git",
      icon: <Cloud size={24} />,
      image:
        "https://images.unsplash.com/photo-1592210454359-9043f067919b?q=80&w=1200&auto=format&fit=crop",
      themeColor: "#06b6d4", // Cyan-500
      gradientEnd: "#3b82f6", // Blue-500
      glowColor: "rgba(6, 182, 212, 0.35)",
    },
    {
      id: 3,
      title: "HireSmart AI Resume Screener",
      category: "cloud",
      desc: "A full-stack, enterprise-grade AI resume screening system. Features role-based auth (Recruiter & Candidate), AI Job-Match parsing, candidate dashboard analytics, and automated SMTP integrations.",
      tech: [
        "FastAPI",
        "PostgreSQL",
        "Python AI",
        "AWS EC2",
        "SMTP",
        "systemd",
      ],
      liveLink: null,
      gitLink: "https://github.com/sneha0018/HireSmart-AI-Resume-Screening.git",
      icon: <Cpu size={24} />,
      image:
        "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=1200&auto=format&fit=crop",
      themeColor: "#a855f7", // Purple-500
      gradientEnd: "#6366f1", // Indigo-500
      glowColor: "rgba(168, 85, 247, 0.35)",
    },
    {
      id: 4,
      title: "Social Media Trend Analyzer",
      category: "python",
      desc: "A high-performance simulation parsing trending keywords and hashtags in real-time. Employs regex tokenization, custom hashing structures, and optimized sorting to scan metrics instantly.",
      tech: [
        "Python",
        "DSA",
        "Regex",
        "Hashing",
        "Sorting Algorithms",
        "Data Analysis",
      ],
      liveLink: null,
      gitLink: "https://github.com/sneha0018/social-media-trend-analyzer.git",
      icon: <BarChart2 size={24} />,
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
      themeColor: "#ff5722", // Brand Orange
      gradientEnd: "#ff8c00", // Brand Amber
      glowColor: "rgba(255, 87, 34, 0.35)",
    },
  ];

  const filters = [
    { value: "all", label: "All Projects" },
    { value: "web", label: "Web Applications" },
    { value: "cloud", label: "Cloud Systems" },
    { value: "python", label: "Python & Scripts" },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projectsData
      : projectsData.filter((p) => p.category === activeFilter);

  // Custom 3D Card tilt component
  const Card = ({ project }) => {
    const cardRef = useRef(null);
    const [tilt, setTilt] = useState({ x: 0, y: 0 });
    const [glowPos, setGlowPos] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e) => {
      const card = cardRef.current;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      setGlowPos({ x, y });

      const w = rect.width;
      const h = rect.height;
      const rx = -(y / h - 0.5) * 12; // Subtle 3D tilt
      const ry = (x / w - 0.5) * 12;

      setTilt({ x: rx, y: ry });
    };

    const handleMouseEnter = () => setIsHovered(true);
    const handleMouseLeave = () => {
      setTilt({ x: 0, y: 0 });
      setIsHovered(false);
    };

    return (
      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.4 }}
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleMouseEnter}
        onTouchEnd={handleMouseLeave}
        style={{
          transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(${isHovered ? 1.02 : 1}, ${isHovered ? 1.02 : 1}, 1)`,
          transition: isHovered ? "none" : "transform 0.5s ease-out",
          boxShadow: isHovered
            ? `0 0 35px ${project.glowColor}, inset 0 0 15px ${project.glowColor}`
            : "none",
          borderColor: isHovered
            ? project.themeColor
            : "rgba(255, 255, 255, 0.08)",
        }}
        className="relative overflow-hidden rounded-[28px] border bg-slate-950/80 text-left flex flex-col justify-between p-8 md:p-10 min-h-[420px] group transition-all duration-300 cursor-default"
      >
        {/* Dynamic Background Image: transitions from dark grayscale to colored scale */}
        <div
          style={{ backgroundImage: `url(${project.image})` }}
          className={`absolute inset-0 bg-cover bg-center transition-all duration-700 -z-20 filter ${
            isHovered
              ? "grayscale-0 scale-105 opacity-35"
              : "grayscale-[100%] opacity-8"
          }`}
        />

        {/* Dark ambient base overlay */}
        <div
          className={`absolute inset-0 bg-gradient-to-t from-black via-black/90 to-black/60 -z-10 transition-all duration-500 ${
            isHovered ? "opacity-80" : "opacity-95"
          }`}
        />

        {/* Cyber scanline/grid overlay for high-tech digital monitor aesthetic */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01),rgba(255,255,255,0.03))] bg-[size:100%_4px,6px_100%] -z-15 pointer-events-none opacity-40" />

        {/* Custom pointer-following radial light */}
        {isHovered && (
          <div
            className="absolute inset-0 pointer-events-none -z-10"
            style={{
              background: `radial-gradient(circle 220px at ${glowPos.x}px ${glowPos.y}px, ${project.glowColor}, transparent)`,
            }}
          />
        )}

        {/* Card Content Top: Tech Capsules */}
        <div>
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tech.map((t, idx) => (
              <span
                key={idx}
                style={{
                  borderColor: isHovered
                    ? `${project.themeColor}50`
                    : "rgba(255, 255, 255, 0.08)",
                  color: isHovered
                    ? project.themeColor
                    : "rgba(255, 255, 255, 0.6)",
                  backgroundColor: isHovered
                    ? `${project.themeColor}12`
                    : "rgba(255, 255, 255, 0.03)",
                }}
                className="text-[10px] font-mono font-bold uppercase tracking-wider px-3 py-1.5 rounded-full border transition-all duration-300"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Card Content Middle: Icon, Title & Description */}
        <div className="flex-1 flex flex-col justify-end my-6">
          {/* Icon with glow matching project color */}
          <div
            style={{
              color: isHovered ? project.themeColor : "rgba(255,255,255,0.4)",
            }}
            className="mb-4 transition-colors duration-300"
          >
            {project.icon}
          </div>

          <h4
            style={{
              textShadow: isHovered
                ? `0 0 15px ${project.themeColor}40`
                : "none",
            }}
            className="text-2xl md:text-3xl font-black font-sans uppercase tracking-wide text-white mb-3 transition-all duration-300"
          >
            {project.title}
          </h4>

          <p className="text-sm text-slate-400 leading-relaxed max-w-xl group-hover:text-slate-200 transition-colors duration-300">
            {project.desc}
          </p>
        </div>

        {/* Card Content Bottom: Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-4 mt-4 w-full border-t border-white/5 pt-6">
          {/* Left button: GITHUB */}
          <a
            href={project.gitLink}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              borderColor: isHovered
                ? `${project.themeColor}50`
                : "rgba(255, 255, 255, 0.1)",
            }}
            className="flex items-center gap-2 bg-white/5 border text-white font-mono font-bold text-xs uppercase tracking-widest px-5 py-3 rounded-full hover:bg-white/10 hover:text-white transition-all duration-300 interactive-element"
          >
            PROJECT_DETAILS &rarr;
          </a>

          {/* Right button: LIVE PREVIEW (if exists) */}
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: `linear-gradient(135deg, ${project.themeColor}, ${project.gradientEnd})`,
                boxShadow: isHovered
                  ? `0 4px 20px ${project.themeColor}40`
                  : "none",
              }}
              className="flex items-center gap-2 text-white font-mono font-bold text-xs uppercase tracking-widest px-5 py-3 rounded-full hover:brightness-110 hover:scale-105 transition-all duration-300 interactive-element"
            >
              LIVE_PREVIEW &rarr;
            </a>
          )}
        </div>
      </motion.div>
    );
  };

  return (
    <section
      id="projects"
      className="py-24 px-4 md:px-12 max-w-7xl mx-auto border-t border-black/5 dark:border-white/5 relative"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-brandOrange/5 blur-[120px] pointer-events-none" />

      {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="text-xs font-mono font-bold tracking-widest text-brandOrange uppercase mb-3">
          // Showcase works
        </h2>
        <h3 className="text-3xl md:text-5xl font-extrabold tracking-tight">
          Portfolio &{" "}
          <span className="bg-gradient-to-r from-white to-brandOrange bg-clip-text text-transparent">
            Creations
          </span>
        </h3>
      </div>

      {/* Filter tab bar */}
      <div className="flex flex-wrap justify-center items-center gap-3 mb-16">
        {filters.map((f, idx) => (
          <button
            key={idx}
            onClick={() => setActiveFilter(f.value)}
            className={`px-5 py-2.5 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-all duration-300 border interactive-element ${
              activeFilter === f.value
                ? "bg-brandOrange border-brandOrange text-white shadow-[0_0_15px_rgba(255,87,34,0.3)]"
                : "bg-black/5 border-black/10 dark:border-white/10 text-slate-700 dark:text-white/70 hover:bg-black/10"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* 2x2 Grid container matching reference */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <Card key={project.id} project={project} />
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;
