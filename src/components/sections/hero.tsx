"use client";

import { motion } from "framer-motion";
import { ChevronDown, Download } from "lucide-react";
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
      className="min-h-screen flex flex-col justify-center relative pt-20 pb-16"
    >
      <SectionWrapper>
        <div className="flex flex-col items-center text-center space-y-8">
          {/* Profile Photo Placeholder */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative"
          >
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full flex items-center justify-center bg-gradient-to-br from-zinc-800 to-black border-2 border-[rgba(16,185,129,0.15)] shadow-[0_0_30px_rgba(16,185,129,0.15)] overflow-hidden">
              <div className="absolute inset-0 bg-emerald-500/10 rounded-full blur-xl"></div>
              <span className="text-4xl md:text-5xl font-bold text-zinc-300 z-10">
                DN
              </span>
            </div>
            <div className="absolute inset-[-4px] rounded-full border border-emerald-500/30 blur-[2px] -z-10 animate-pulse"></div>
          </motion.div>

          {/* Text Content */}
          <div className="space-y-4 max-w-2xl mx-auto">
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent"
            >
              Durgesh Nandan
            </motion.h1>

            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-xl md:text-2xl text-zinc-400 font-medium"
            >
              Computer Engineering Student
            </motion.h2>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="h-8 flex items-center justify-center text-emerald-500 font-medium"
            >
              <TypingAnimation
                words={[
                  "Learning Python.",
                  "Building Projects.",
                  "Data Analytics Intern.",
                  "Always Improving.",
                ]}
              />
            </motion.div>
          </div>

          {/* CTAs */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-4 pt-4"
          >
            <button
              onClick={() => scrollTo("projects")}
              className="px-6 py-3 rounded-lg bg-emerald-500 text-black font-semibold hover:bg-emerald-400 transition-colors"
            >
              View Projects
            </button>
            <a
              href="/resume.pdf"
              download
              className="px-6 py-3 rounded-lg border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] text-white font-medium hover:bg-[rgba(255,255,255,0.05)] hover:border-[rgba(255,255,255,0.15)] transition-all flex items-center gap-2"
            >
              <Download size={18} />
              <span>Resume</span>
            </a>
            <button
              onClick={() => scrollTo("contact")}
              className="px-6 py-3 rounded-lg border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] text-white font-medium hover:bg-[rgba(255,255,255,0.05)] hover:border-[rgba(255,255,255,0.15)] transition-all"
            >
              Contact Me
            </button>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Scroll Down */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <button
            onClick={() => scrollTo("about")}
            className="text-zinc-500 hover:text-emerald-500 transition-colors"
            aria-label="Scroll down"
          >
            <ChevronDown size={32} strokeWidth={1.5} />
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
