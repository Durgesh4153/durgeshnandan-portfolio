"use client";

import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";
import { SectionWrapper } from "../section-wrapper";
import { SectionHeading } from "../ui/section-heading";

export default function CurrentlyLearningSection() {
  const topics = [
    "Python",
    "Pandas",
    "NumPy",
    "Data Analytics",
    "SQL"
  ];

  return (
    <section id="learning" className="py-20">
      <SectionWrapper>
        <SectionHeading title="Currently Learning" subtitle="Active Roadmap" />
        
        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {topics.map((topic, i) => (
            <motion.div
              key={topic}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="relative p-5 rounded-2xl border border-white/10 bg-white/[0.03] flex flex-col items-center text-center group hover:border-emerald-500/30 transition-colors"
            >
              <div className="absolute top-3 right-3 flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
              </div>
              
              <div className="p-3 bg-white/5 rounded-xl mb-3 mt-2 text-zinc-300 group-hover:text-emerald-500 group-hover:bg-emerald-500/10 transition-colors">
                <BookOpen className="w-6 h-6" />
              </div>
              
              <h4 className="text-white font-medium text-sm mb-1">{topic}</h4>
              <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-semibold">In Progress</span>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>
    </section>
  );
}
