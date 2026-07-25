"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { SectionWrapper } from "../section-wrapper";
import { SectionHeading } from "../ui/section-heading";

const topics = [
  {
    name: "Python",
    level: 60,
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
    color: "from-blue-500/20 to-yellow-400/20",
    border: "hover:border-yellow-400/30",
  },
  {
    name: "Pandas",
    level: 30,
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original-wordmark.svg",
    color: "from-indigo-500/20 to-pink-500/20",
    border: "hover:border-indigo-400/30",
  },
  {
    name: "NumPy",
    level: 25,
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg",
    color: "from-blue-400/20 to-cyan-400/20",
    border: "hover:border-blue-400/30",
  },
  {
    name: "Data Analytics",
    level: 45,
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/anaconda/anaconda-original.svg",
    color: "from-emerald-500/20 to-teal-400/20",
    border: "hover:border-emerald-400/30",
  },
  {
    name: "SQL",
    level: 40,
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
    color: "from-sky-500/20 to-blue-400/20",
    border: "hover:border-sky-400/30",
  },
];

export default function CurrentlyLearningSection() {
  return (
    <section id="learning" className="py-24">
      <SectionWrapper>
        <SectionHeading
          title="Currently Learning"
          subtitle="An honest look at where I am in my learning journey."
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {topics.map((topic, i) => (
            <motion.div
              key={topic.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`group relative p-5 rounded-2xl glass-card border border-white/[0.08] overflow-hidden transition-all duration-300 ${topic.border}`}
            >
              {/* Gradient blob */}
              <div className={`absolute inset-0 bg-gradient-to-br ${topic.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`} />

              {/* Top line */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                {/* Logo */}
                <div className="w-12 h-12 mb-4 relative">
                  <Image
                    src={topic.logo}
                    alt={topic.name}
                    width={48}
                    height={48}
                    className="object-contain drop-shadow-sm"
                    unoptimized
                  />
                </div>

                {/* Name + status */}
                <div className="flex items-start justify-between gap-1 mb-3">
                  <h4 className="text-white font-semibold text-sm leading-tight">{topic.name}</h4>
                  <span className="relative flex h-2 w-2 mt-0.5 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                </div>

                {/* Progress bar */}
                <div className="h-1 rounded-full bg-white/[0.08] overflow-hidden mb-1.5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${topic.level}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + 0.4, duration: 1, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-emerald-400"
                  />
                </div>
                <div className="flex justify-between">
                  <span className="text-[10px] text-zinc-600 uppercase tracking-wider">In Progress</span>
                  <span className="text-[10px] text-zinc-500 font-mono">{topic.level}%</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
          className="mt-8 text-center text-xs text-zinc-600 italic"
        >
          * Progress is a self-assessed estimate based on honest reflection, not a certification.
        </motion.p>
      </SectionWrapper>
    </section>
  );
}
