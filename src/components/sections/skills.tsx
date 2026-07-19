"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "../section-wrapper";
import { SectionHeading } from "../ui/section-heading";

interface SkillItem {
  name: string;
  status: string;
  details?: string;
}

interface SkillCategory {
  category: string;
  items: SkillItem[];
}

const skillsData: SkillCategory[] = [
  {
    category: "Programming",
    items: [
      { name: "Python", status: "Beginner" },
      { name: "SQL", status: "Beginner" },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "MySQL", status: "Beginner" },
    ],
  },
  {
    category: "Spreadsheet",
    items: [
      { name: "Microsoft Excel", status: "Learning", details: "VLOOKUP, Filtering, Sorting, Conditional Formatting, Pivot Tables, Remove Duplicates" },
    ],
  },
  {
    category: "Libraries",
    items: [
      { name: "Pandas", status: "Learning" },
      { name: "NumPy", status: "Learning" },
    ],
  },
  {
    category: "Learning Next",
    items: [
      { name: "Matplotlib", status: "Planned" },
      { name: "Flask", status: "Planned" },
      { name: "C", status: "Planned" },
      { name: "C++", status: "Planned" },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "GitHub", status: "Learning" },
      { name: "VS Code", status: "Learning" },
      { name: "Overleaf", status: "Beginner" },
      { name: "MySQL Workbench", status: "Beginner" },
    ],
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

function getStatusColor(status: string) {
  switch (status) {
    case "Beginner":
      return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
    case "Learning":
      return "bg-amber-500/10 text-amber-500 border-amber-500/20";
    case "Planned":
      return "bg-zinc-500/10 text-zinc-400 border-zinc-500/20";
    default:
      return "bg-zinc-500/10 text-zinc-400 border-zinc-500/20";
  }
}

export function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <SectionWrapper>
        <SectionHeading title="Skills & Technologies" />
        
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12"
        >
          {skillsData.map((category, idx) => (
            <motion.div
              key={idx}
              variants={item}
              className="p-6 rounded-2xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] hover:bg-[rgba(255,255,255,0.05)] hover:border-[rgba(255,255,255,0.15)] hover:shadow-[0_0_20px_rgba(16,185,129,0.05)] transition-all duration-300 group"
            >
              <h3 className="text-lg font-semibold text-white mb-6 group-hover:text-emerald-400 transition-colors">
                {category.category}
              </h3>
              <div className="space-y-4">
                {category.items.map((skill, skillIdx) => (
                  <div key={skillIdx} className="flex flex-col gap-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-zinc-300 font-medium">
                        {skill.name}
                      </span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full border ${getStatusColor(
                          skill.status
                        )} whitespace-nowrap`}
                      >
                        {skill.status}
                      </span>
                    </div>
                    {skill.details && (
                      <span className="text-sm text-zinc-500 leading-snug">
                        {skill.details}
                      </span>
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
