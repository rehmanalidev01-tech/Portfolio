import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code,
  Layout,
  Server,
  Database,
  Cpu,
  Flame,
  GitBranch,
  Zap,
  Send,
  Container,
  Terminal,
  Sparkles,
  Layers,
  Globe,
  Wrench,
} from "lucide-react";
import { Figma } from "./Icons";
import { skills } from "../data/Project";

const iconMap = {
  Code: Code,
  Layout: Layout,
  Server: Server,
  Database: Database,
  Cpu: Cpu,
  Flame: Flame,
  GitBranch: GitBranch,
  Zap: Zap,
  Send: Send,
  Figma: Figma,
  Container: Container,
  Terminal: Terminal,
  Sparkles: Sparkles,
  Layers: Layers,
  Globe: Globe,
};

const categories = ["All", "Frontend", "Backend", "Tools"];

const SkillSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-grid-pattern">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-cyan-500/10 blur-[130px] rounded-full pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-blue-600/10 blur-[140px] rounded-full pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-3 shadow-sm shadow-cyan-500/10"
          >
            <Wrench className="w-3.5 h-3.5 text-cyan-400" />
            <span>Tech Stack & Tools</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-['Space_Grotesk']"
          >
            Technologies &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
              Tools Stack
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-400 text-sm sm:text-base mt-4"
          >
            The modern frameworks, languages, databases, and developer tools I leverage to craft scalable and fast web products.
          </motion.p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            const count =
              cat === "All"
                ? skills.length
                : skills.filter((s) => s.category === cat).length;

            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? "bg-cyan-500 text-black font-bold shadow-lg shadow-cyan-500/25 scale-105"
                    : "bg-[#0c1222]/80 text-slate-300 hover:text-white hover:bg-slate-800/80 border border-cyan-500/20"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[11px] px-1.5 py-0.5 rounded-md font-mono ${
                    isActive
                      ? "bg-black/20 text-black font-bold"
                      : "bg-slate-800/80 text-cyan-400 border border-cyan-500/20"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tools / Tech Stack Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3.5 sm:gap-4"
        >
          <AnimatePresence>
            {filteredSkills.map((skill, index) => {
              const IconComp = iconMap[skill.icon] || Code;
              const skillColor = skill.color || "#22d3ee";

              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.25, delay: index * 0.02 }}
                  key={skill.name}
                  className="group relative p-4 rounded-2xl bg-[#090f1e]/85 border border-cyan-500/15 hover:border-cyan-400/50 hover:bg-[#0d162d] transition-all backdrop-blur-sm shadow-md hover:shadow-xl hover:shadow-cyan-500/10 flex flex-col items-center text-center justify-between gap-3 overflow-hidden"
                >
                  {/* Subtle top ambient glow for tech accent */}
                  <div
                    className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none"
                    style={{ backgroundColor: skillColor }}
                  />

                  {/* Icon Container */}
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-inner"
                    style={{
                      backgroundColor: `${skillColor}15`,
                      color: skillColor,
                      border: `1px solid ${skillColor}35`,
                    }}
                  >
                    <IconComp className="w-6 h-6" />
                  </div>

                  {/* Tech Title & Category Tag */}
                  <div className="w-full">
                    <h3 className="font-bold text-white text-sm sm:text-base group-hover:text-cyan-300 transition-colors truncate">
                      {skill.name}
                    </h3>
                    <span className="inline-block mt-1 text-[11px] font-mono text-slate-400 group-hover:text-slate-300 transition-colors">
                      {skill.tag || skill.category}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

export default SkillSection;
