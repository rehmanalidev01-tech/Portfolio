import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  ArrowRight,
  Send,
  Code2,
  Database,
  Zap,
  CheckCircle2,
} from "lucide-react";
import { personalInfo } from "../data/Project";

const HeroSection = () => {
  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 md:pt-36 md:pb-24 flex items-center overflow-hidden bg-grid-pattern"
    >
      {/* Ambient Cyber Cyan Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[500px] h-[350px] md:h-[500px] bg-cyan-500/15 blur-[120px] rounded-full pointer-events-none -z-10 animate-pulse"></div>
      <div className="absolute bottom-10 right-1/4 w-[300px] md:w-[450px] h-[300px] md:h-[450px] bg-blue-600/10 blur-[130px] rounded-full pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-6 shadow-sm shadow-cyan-500/10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>{personalInfo.availability}</span>
            </div>

            {/* Main Greeting & Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight mb-4 font-['Space_Grotesk']">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-400">{personalInfo.name}</span>
            </h1>

            {/* Animated Dynamic Typing Title */}
            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-200 mb-6 flex flex-wrap items-center gap-2">
              <span className="text-slate-400 font-light">I build as a</span>
              <span className="text-cyan-400 font-mono underline decoration-cyan-500/40 decoration-wavy underline-offset-8">
                <TypeAnimation
                  sequence={[
                    "Full Stack Developer",
                    2500,
                    "React.js Developer",
                    2500,

                    "UI/UX  Specialist",
                    2500,
                  ]}
                  wrapper="span"
                  speed={45}
                  repeat={Infinity}
                />
              </span>
            </div>

            {/* Sub-headline / Pitch */}
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mb-8 font-normal">
              {personalInfo.tagline} {personalInfo.shortBio}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10">
              <button
                onClick={() => handleScrollTo("projects")}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-400/40 transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => handleScrollTo("contact")}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#0b1120] hover:bg-[#111a30] text-cyan-300 font-semibold text-sm border border-cyan-500/30 hover:border-cyan-400/60 flex items-center justify-center gap-2 transition-all cursor-pointer transform hover:-translate-y-0.5"
              >
                <Send className="w-4 h-4 text-cyan-400" />
                <span>Let's Discuss Project</span>
              </button>
            </div>

            {/* Quick Micro Highlights */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-slate-400 font-mono">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>Pixel-Perfect UI</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>Clean Architecture</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>Lighthouse 95+ Speed</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Hero Visual & Floating Tech Orbit */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="lg:col-span-5 flex items-center justify-center relative"
          >
            {/* Glowing Backdrop Aura */}
            <div className="relative w-[300px] sm:w-[380px] md:w-[420px] aspect-square flex items-center justify-center">
              {/* Outer Pulsing Glow Rings */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-500/20 via-blue-500/10 to-teal-500/20 blur-2xl animate-pulse"></div>
              <div className="absolute inset-4 rounded-full border border-cyan-500/20 border-dashed animate-spin-slow"></div>
              <div className="absolute inset-10 rounded-full border border-cyan-400/30"></div>

              {/* Main Avatar Container */}
              <div className="relative z-10 w-[260px] sm:w-[320px] h-[260px] sm:h-[320px] rounded-full p-2 bg-gradient-to-b from-cyan-400/40 via-cyan-900/30 to-blue-900/40 border border-cyan-400/50 shadow-[0_0_50px_rgba(6,182,212,0.25)] flex items-center justify-center overflow-hidden">
                <div className="w-full h-full rounded-full bg-[#070b16] overflow-hidden flex items-end justify-center relative">
                  <img
                    src="/HeroImage.png"
                    alt={personalInfo.name}
                    className="w-full h-full object-cover object-top scale-105 hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80";
                    }}
                  />
                  {/* Subtle bottom gradient shade */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070e] via-transparent to-transparent opacity-60"></div>
                </div>
              </div>

              {/* Floating Tech Badges with Framer Motion float */}
              {/* Badge 1: React */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-2 left-2 z-20 flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#09101f]/90 border border-cyan-400/40 shadow-lg shadow-cyan-950/40 backdrop-blur-md"
              >
                <div className="w-6 h-6 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                  <Code2 className="w-4 h-4 text-cyan-400" />
                </div>
                <div className="text-left">
                  <div className="text-[11px] font-bold text-white leading-none">React 19</div>
                  <div className="text-[9px] text-cyan-400 font-mono">Modern UI</div>
                </div>
              </motion.div>

              {/* Badge 2: Full Stack / Node */}
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-1/2 -right-4 sm:-right-8 -translate-y-1/2 z-20 flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#09101f]/90 border border-teal-400/40 shadow-lg shadow-teal-950/40 backdrop-blur-md"
              >
                <div className="w-6 h-6 rounded-lg bg-teal-500/20 flex items-center justify-center">
                  <Database className="w-4 h-4 text-teal-300" />
                </div>
                <div className="text-left">
                  <div className="text-[11px] font-bold text-white leading-none">Node & MERN</div>
                  <div className="text-[9px] text-teal-400 font-mono">Full Stack</div>
                </div>
              </motion.div>

              {/* Badge 3: Fast Performance */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -bottom-3 left-6 z-20 flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#09101f]/90 border border-blue-400/40 shadow-lg shadow-blue-950/40 backdrop-blur-md"
              >
                <div className="w-6 h-6 rounded-lg bg-blue-500/20 flex items-center justify-center">
                  <Zap className="w-4 h-4 text-cyan-400" />
                </div>
                <div className="text-left">
                  <div className="text-[11px] font-bold text-white leading-none">100% Speed</div>
                  <div className="text-[9px] text-blue-300 font-mono">Optimized</div>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 md:mt-24 grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 sm:p-6 rounded-2xl bg-[#090f1d]/70 border border-cyan-500/15 backdrop-blur-xl shadow-xl"
        >
          {personalInfo.stats.map((stat, idx) => (
            <div
              key={idx}
              className={`flex flex-col items-center justify-center text-center p-3 ${
                idx !== personalInfo.stats.length - 1
                  ? "sm:border-r sm:border-slate-800/80"
                  : ""
              }`}
            >
              <span className="text-2xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 font-['Space_Grotesk']">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm text-slate-400 font-medium mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
