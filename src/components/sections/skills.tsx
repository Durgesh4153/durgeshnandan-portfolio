"use client";

import { motion, type Variants } from "framer-motion";
import { SectionWrapper } from "../section-wrapper";
import { SectionHeading } from "../ui/section-heading";

interface SkillItem {
  name: string;
  status: "Beginner" | "Learning" | "Planned";
  details?: string;
}

interface SkillCategory {
  category: string;
  emoji: string;
  color: string;
  items: SkillItem[];
}

const skillsData: SkillCategory[] = [
  {
    category: "Programming",
    emoji: "💻",
    color: "emerald",
    items: [
      { name: "Python", status: "Beginner" },
      { name: "SQL", status: "Beginner" },
    ],
  },
  {
    category: "Database",
    emoji: "🗄️",
    color: "blue",
    items: [
      { name: "MySQL", status: "Beginner" },
    ],
  },
  {
    category: "Spreadsheet",
    emoji: "📊",
    color: "green",
    items: [
      { name: "Microsoft Excel", status: "Learning", details: "VLOOKUP · Filtering · Sorting · Conditional Formatting · Pivot Tables · Remove Duplicates" },
    ],
  },
  {
    category: "Libraries",
    emoji: "📦",
    color: "amber",
    items: [
      { name: "Pandas", status: "Learning" },
      { name: "NumPy", status: "Learning" },
    ],
  },
  {
    category: "Learning Next",
    emoji: "🚀",
    color: "purple",
    items: [
      { name: "Matplotlib", status: "Planned" },
      { name: "Flask", status: "Planned" },
      { name: "C", status: "Planned" },
      { name: "C++", status: "Planned" },
    ],
  },
  {
    category: "Tools",
    emoji: "🛠️",
    color: "zinc",
    items: [
      { name: "GitHub", status: "Learning" },
      { name: "VS Code", status: "Learning" },
      { name: "Overleaf", status: "Beginner" },
      { name: "MySQL Workbench", status: "Beginner" },
    ],
  },
];

const statusStyle: Record<string, string> = {
  Beginner: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  Learning:  "bg-amber-500/10  text-amber-400  border-amber-500/20",
  Planned:   "bg-zinc-700/40   text-zinc-400   border-zinc-600/30",
};

const container: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <SectionWrapper>
        <SectionHeading title="Skills & Technologies" subtitle="Honest assessment — no fake progress bars." />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-14"
        >
          {skillsData.map((category, idx) => (
            <motion.div
              key={idx}
              variants={item}
              className="group relative p-6 rounded-2xl glass-card overflow-hidden"
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl">{category.emoji}</span>
                <h3 className="text-base font-semibold text-white group-hover:text-emerald-400 transition-colors duration-300">
                  {category.category}
                </h3>
              </div>

              <div className="space-y-3.5">
                {category.items.map((skill, skillIdx) => (
                  <div key={skillIdx} className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-zinc-300 text-sm font-medium">{skill.name}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold tracking-wide ${statusStyle[skill.status]}`}>
                        {skill.status}
                      </span>
                    </div>
                    {skill.details && (
                      <p className="text-xs text-zinc-600 leading-relaxed">{skill.details}</p>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </SectionWrapper>
    </section>
  );
}
