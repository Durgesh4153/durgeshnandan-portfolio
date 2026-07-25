"use client";

import { motion } from "framer-motion";
import { ChevronDown, Download, ArrowRight, Sparkles } from "lucide-react";
import { SectionWrapper } from "../section-wrapper";
import { TypingAnimation } from "../ui/typing-animation";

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
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-teal-500/[0.02] blur-[120px]" />
      </div>

      <SectionWrapper>
        <div className="flex flex-col items-center text-center space-y-10">

          {/* Availability badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-teal-500/15 bg-teal-500/5 text-xs text-teal-400 font-medium"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-teal-500" />
            </span>
            Available for Internships
          </motion.div>

          {/* Avatar */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative"
          >
            {/* Spinning dashed ring */}
            <div
              className="absolute inset-[-5px] rounded-full border border-dashed border-teal-500/10"
              style={{ animation: "spin 30s linear infinite" }}
            />
            <div className="w-32 h-32 md:w-36 md:h-36 rounded-full flex items-center justify-center bg-zinc-900 border border-white/5 shadow-xl overflow-hidden relative z-10">
              <span className="text-4xl md:text-5xl font-bold tracking-tighter text-zinc-100 font-heading select-none">
                DN<span className="text-teal-500">.</span>
              </span>
            </div>
          </motion.div>

          {/* Name + role */}
          <div className="space-y-4 max-w-3xl mx-auto">
            <motion.h1
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="text-4xl md:text-6xl font-bold tracking-tight"
            >
              <span className="text-zinc-100">
                Durgesh Nandan
              </span>
            </motion.h1>

            <motion.div
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex items-center justify-center gap-2 text-zinc-400 text-base md:text-lg font-medium"
            >
              <Sparkles size={14} className="text-teal-500" />
              <span>Computer Engineering Student</span>
              <span className="text-zinc-600 font-light">|</span>
              <span className="text-amber-500 font-semibold tracking-wide">Finance & Analytics focused</span>
              <Sparkles size={14} className="text-teal-500" />
            </motion.div>

            <motion.div
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="h-8 flex items-center justify-center text-teal-400 font-semibold text-lg"
            >
              <TypingAnimation words={[
                "Data Analytics Intern.",
                "Analyzing Risk Portfolios.",
                "Working with Python & SQL.",
                "Solving complex problems.",
              ]} />
            </motion.div>
          </div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-3.5"
          >
            <button
              onClick={() => scrollTo("projects")}
              className="group px-6 py-2.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-[#0F1115] font-semibold text-sm transition-all duration-200 flex items-center gap-1.5 shadow-sm border border-teal-600/25"
            >
              View Projects
              <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
            <a
              href="/resume.pdf"
              download
              className="px-6 py-2.5 rounded-lg border border-white/5 bg-white/[0.02] text-zinc-300 hover:text-white hover:bg-white/[0.05] hover:border-white/10 text-sm font-medium transition-all duration-200 flex items-center gap-1.5"
            >
              <Download size={14} className="text-teal-400" />
              Download Resume
            </a>
            <button
              onClick={() => scrollTo("contact")}
              className="px-6 py-2.5 rounded-lg border border-teal-500/20 text-teal-400 hover:bg-teal-500/5 hover:border-teal-500/30 text-sm font-medium transition-all duration-200"
            >
              Contact Me
            </button>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <span className="text-[9px] text-zinc-500 font-mono tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <button
            onClick={() => scrollTo("about")}
            className="text-zinc-500 hover:text-teal-500 transition-colors"
            aria-label="Scroll down"
          >
            <ChevronDown size={20} strokeWidth={1.5} />
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
