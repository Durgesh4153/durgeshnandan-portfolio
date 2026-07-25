"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "../section-wrapper";
import { SectionHeading } from "../ui/section-heading";

const topics = [
  { name: "Python",          icon: "🐍", level: 60 },
  { name: "Pandas",          icon: "🐼", level: 30 },
  { name: "NumPy",           icon: "🔢", level: 25 },
  { name: "Data Analytics",  icon: "📊", level: 45 },
  { name: "SQL",             icon: "🗄️", level: 40 },
];

export default function CurrentlyLearningSection() {
  return (
    <section id="learning" className="py-24">
      <SectionWrapper>
        <SectionHeading
          title="Currently Learning"
          subtitle="An honest look at where I am in my learning journey."
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {topics.map((topic, i) => (
            <motion.div
              key={topic.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" }}
              className="group relative p-6 rounded-2xl glass-card overflow-hidden"
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{topic.icon}</span>
                  <div>
                    <h4 className="text-white font-semibold text-sm">{topic.name}</h4>
                    <span className="text-[10px] uppercase tracking-widest text-emerald-500/70 font-semibold">In Progress</span>
                  </div>
                </div>
                {/* Live dot */}
                <span className="relative flex h-2.5 w-2.5 mt-1">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                </span>
              </div>

              {/* Progress bar */}
              <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${topic.level}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.3, duration: 0.9, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-emerald-400"
                />
              </div>
              <div className="flex justify-between mt-1.5">
                <span className="text-[10px] text-zinc-600">Progress</span>
                <span className="text-[10px] text-zinc-500 font-mono">{topic.level}%</span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-8 text-center text-xs text-zinc-600 italic"
        >
          * Progress is a self-assessed estimate based on honest reflection, not a certification.
        </motion.p>
      </SectionWrapper>
    </section>
  );
}
