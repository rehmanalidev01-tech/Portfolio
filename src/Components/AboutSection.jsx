import { motion } from "framer-motion";
import {
  Code,
  ShieldCheck,
  Zap,
  Sparkles,
  Layers,
  Terminal,
  CheckCircle2,
  ExternalLink,
  Laptop,
} from "lucide-react";
import { personalInfo } from "../data/Project";

const principles = [
  {
    icon: Zap,
    title: "Blazing Fast & Optimized",
    desc: "Every component and API is tuned for sub-second load times, smooth 60fps rendering, and high Lighthouse scores.",
  },
  {
    icon: Layers,
    title: "Clean Modular Architecture",
    desc: "Maintainable, scalable, and reusable codebases following best design patterns and strict typing practices.",
  },
  {
    icon: Sparkles,
    title: "Pixel-Perfect UI/UX",
    desc: "Translating sophisticated Figma designs into responsive, accessible, and delightful interactive web experiences.",
  },
  {
    icon: ShieldCheck,
    title: "Production Ready & Secure",
    desc: "Implementing secure authentication, robust error handling, and scalable backend workflows.",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#05070e]">
      {/* Background radial accent */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-cyan-500/10 blur-[140px] rounded-full pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-3"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>About Rehman</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-['Space_Grotesk']"
          >
            Passionate About Building <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
              High-Impact Digital Products
            </span>
          </motion.h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Story & Philosophy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 flex flex-col gap-6"
          >
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              I am a dedicated <strong className="text-cyan-300 font-semibold">Full Stack Web Developer</strong> who loves solving challenging software engineering problems. With a deep focus on React, modern frontend tooling, and scalable backend services, I bridge the gap between design and high-performance engineering.
            </p>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Whether architecting a full-stack SaaS product from the ground up or elevating an existing application with slick animations and responsive UI, I prioritize code clarity, security, speed, and real business value.
            </p>

            {/* Core Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
              {principles.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={index}
                    className="p-4 rounded-xl bg-[#0a1020]/70 border border-cyan-500/15 hover:border-cyan-400/40 transition-all group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-cyan-500/15 flex items-center justify-center text-cyan-400 mb-3 group-hover:scale-110 transition-transform">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-normal">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Interactive Code Terminal Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="rounded-2xl bg-[#090f1d] border border-cyan-500/30 overflow-hidden shadow-2xl shadow-cyan-950/40">
              
              {/* Terminal Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#0c1427] border-b border-cyan-500/20">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-cyan-400/80 font-mono">
                  <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                  <span>developer.config.ts</span>
                </div>
                <div className="text-[10px] text-slate-500 font-mono">UTF-8</div>
              </div>

              {/* Code Body */}
              <div className="p-5 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto text-slate-300">
                <p>
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-cyan-300">developer</span> = {"{"}
                </p>
                <div className="pl-4 sm:pl-6 space-y-1">
                  <p>
                    <span className="text-slate-400">name:</span>{" "}
                    <span className="text-emerald-300">"{personalInfo.name}"</span>,
                  </p>
                  <p>
                    <span className="text-slate-400">role:</span>{" "}
                    <span className="text-emerald-300">"{personalInfo.role}"</span>,
                  </p>
                  <p>
                    <span className="text-slate-400">primaryStack:</span> [
                    <span className="text-cyan-300">"React 19"</span>,{" "}
                    <span className="text-cyan-300">"Next.js"</span>,{" "}
                    <span className="text-cyan-300">"Node.js"</span>,{" "}
                    <span className="text-cyan-300">"Tailwind"</span>
                    ],
                  </p>
                  <p>
                    <span className="text-slate-400">database:</span> [
                    <span className="text-amber-300">"MongoDB"</span>,{" "}
                    <span className="text-amber-300">"PostgreSQL"</span>
                    ],
                  </p>
                  <p>
                    <span className="text-slate-400">loves:</span> [
                    <span className="text-pink-300">"Clean Code"</span>,{" "}
                    <span className="text-pink-300">"Smooth Animations"</span>,{" "}
                    <span className="text-pink-300">"Speed"</span>
                    ],
                  </p>
                  <p>
                    <span className="text-slate-400">availableForHire:</span>{" "}
                    <span className="text-cyan-400 font-bold">true</span>,
                  </p>
                  <p>
                    <span className="text-purple-400">executeCode</span>: () =&gt; {"{"}
                  </p>
                  <p className="pl-4 text-slate-400">
                    <span className="text-purple-400">return</span>{" "}
                    <span className="text-emerald-300">
                      "Delivering world-class digital experiences!"
                    </span>
                    ;
                  </p>
                  <p>{"}"}</p>
                </div>
                <p>{"};"}</p>
                
                <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span className="text-cyan-400 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
                    Ready to build your next big idea
                  </span>
                  <a
                    href="#contact"
                    className="text-cyan-400 hover:underline flex items-center gap-1"
                  >
                    <span>Contact</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
