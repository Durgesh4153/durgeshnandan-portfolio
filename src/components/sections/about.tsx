"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "../section-wrapper";
import { SectionHeading } from "../ui/section-heading";
import { Timeline } from "../ui/timeline";

const timelineItems = [
  { year: "2024", title: "Started B.E Computer Engineering", subtitle: "Vasantdada Patil Pratishthan's COE" },
  { year: "2026", title: "Participated — ET Gen AI Hackathon", subtitle: "Semi-Finalist · The Economic Times" },
  { year: "2026", title: "Winner — Obscure Code Conquest", subtitle: "Technetics 2K26 · Dept. of Computer Engineering" },
  { year: "2026", title: "Data Analytics Internship", subtitle: "Utkarsh Small Finance Bank" },
];

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <SectionWrapper>
        <SectionHeading title="About Me" />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-start mt-14">

          {/* Bio */}
          <div className="lg:col-span-3 space-y-5 text-zinc-400 leading-[1.9] text-[15px]">
            <p>
              I'm a <span className="text-white font-medium">Computer Engineering student</span> with a genuine curiosity for how technology shapes the world. I'm currently deepening my skills in <span className="text-emerald-400 font-medium">Python</span>, data manipulation with <span className="text-emerald-400 font-medium">Pandas & NumPy</span>, and picking up real industry experience along the way.
            </p>
            <p>
              As a <span className="text-white font-medium">Data Analytics Intern at Utkarsh Small Finance Bank</span>, I work with real datasets daily — cleaning, validating, and drawing insights from raw data using Excel, VLOOKUP, and Python libraries.
            </p>
            <p>
              Outside of work, I enjoy competing in hackathons and coding events. I've been a <span className="text-emerald-400 font-medium">Semi-Finalist at the ET Gen AI Hackathon 2026</span> and won the <span className="text-emerald-400 font-medium">Obscure Code Conquest</span> at Technetics 2K26 — both experiences that pushed me to build and think under pressure.
            </p>

            {/* Trait chips */}
            <div className="flex flex-wrap gap-2 pt-2">
              {["Curious Learner", "Problem Solver", "Hackathon Enthusiast", "Data Driven", "Team Player"].map(t => (
                <span key={t} className="text-xs px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 font-medium">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-2 p-6 rounded-2xl glass-card"
          >
            <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-widest mb-6 flex items-center gap-2">
              <span className="w-4 h-[1px] bg-emerald-500 inline-block" />
              Journey
            </h3>
            <Timeline items={timelineItems} />
          </motion.div>
        </div>
      </SectionWrapper>
    </section>
  );
}
