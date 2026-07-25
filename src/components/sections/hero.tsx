"use client";

import { motion } from "framer-motion";
import { ChevronDown, Download, ArrowRight, Sparkles } from "lucide-react";
import { SectionWrapper } from "../section-wrapper";
import { TypingAnimation } from "../ui/typing-animation";

const stats = [
  { value: "1+", label: "Year Learning" },
  { value: "2", label: "Projects Built" },
  { value: "5+", label: "Events" },
  { value: "1", label: "Internship" },
];

export function Hero() {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center relative pt-24 pb-16 overflow-hidden"
    >
      {/* Background radial spotlight */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-emerald-500/[0.04] blur-[120px]" />
      </div>

      <SectionWrapper>
        <div className="flex flex-col items-center text-center space-y-10">

          {/* Availability badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-xs text-emerald-400 font-medium"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            Open to opportunities
          </motion.div>

          {/* Avatar */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative"
          >
            {/* Outer glow ring */}
            <div className="absolute inset-[-8px] rounded-full bg-gradient-to-br from-emerald-500/20 to-transparent blur-md" />
            {/* Spinning dashed ring */}
            <div
              className="absolute inset-[-6px] rounded-full border border-dashed border-emerald-500/20"
              style={{ animation: "spin 20s linear infinite" }}
            />
            <div className="w-36 h-36 md:w-44 md:h-44 rounded-full flex items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-800 to-black border border-emerald-500/25 shadow-[0_0_40px_rgba(16,185,129,0.12)] overflow-hidden relative z-10">
              <span className="text-5xl md:text-6xl font-bold bg-gradient-to-br from-white to-zinc-400 bg-clip-text text-transparent select-none">
                DN
              </span>
            </div>
          </motion.div>

          {/* Name + role */}
          <div className="space-y-3 max-w-3xl mx-auto">
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="text-5xl md:text-7xl font-bold tracking-tight"
            >
              <span className="bg-gradient-to-b from-white via-white to-zinc-500 bg-clip-text text-transparent">
                Durgesh Nandan
              </span>
            </motion.h1>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="flex items-center justify-center gap-2 text-zinc-400 text-lg md:text-xl font-medium"
            >
              <Sparkles size={16} className="text-emerald-500" />
              <span>Computer Engineering Student</span>
              <Sparkles size={16} className="text-emerald-500" />
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="h-9 flex items-center justify-center text-emerald-400 font-semibold text-xl"
            >
              <TypingAnimation words={[
                "Learning Python.",
                "Building Projects.",
                "Data Analytics Intern.",
                "Always Improving.",
              ]} />
            </motion.div>
          </div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <button
              onClick={() => scrollTo("projects")}
              className="group px-7 py-3 rounded-xl bg-emerald-500 text-black font-semibold hover:bg-emerald-400 transition-all duration-200 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] flex items-center gap-2"
            >
              View Projects
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href="/resume.pdf"
              download
              className="px-7 py-3 rounded-xl border border-white/10 bg-white/[0.04] text-white font-medium hover:bg-white/[0.07] hover:border-white/20 transition-all duration-200 flex items-center gap-2 backdrop-blur-sm"
            >
              <Download size={16} className="text-emerald-400" />
              Download Resume
            </a>
            <button
              onClick={() => scrollTo("contact")}
              className="px-7 py-3 rounded-xl border border-emerald-500/25 text-emerald-400 font-medium hover:bg-emerald-500/10 hover:border-emerald-500/40 transition-all duration-200"
            >
              Contact Me
            </button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="grid grid-cols-4 gap-4 md:gap-8 pt-4 border-t border-white/5 w-full max-w-lg"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-0.5">
                <span className="text-xl md:text-2xl font-bold text-white">{stat.value}</span>
                <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-medium text-center leading-tight">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <span className="text-[10px] text-zinc-600 uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <button
            onClick={() => scrollTo("about")}
            className="text-zinc-600 hover:text-emerald-500 transition-colors"
            aria-label="Scroll down"
          >
            <ChevronDown size={24} strokeWidth={1.5} />
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
