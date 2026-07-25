"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import { SectionWrapper } from "../section-wrapper";
import { SectionHeading } from "../ui/section-heading";

interface SkillItem {
  name: string;
  status: "Beginner" | "Learning" | "Planned";
  logo?: string;
  details?: string;
}

interface SkillCategory {
  category: string;
  emoji: string;
  items: SkillItem[];
}

const skillsData: SkillCategory[] = [
  {
    category: "Programming",
    emoji: "💻",
    items: [
      { name: "Python", status: "Beginner", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
      { name: "SQL",    status: "Beginner", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg" },
    ],
  },
  {
    category: "Database",
    emoji: "🗄️",
    items: [
      { name: "MySQL", status: "Beginner", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
    ],
  },
  {
    category: "Spreadsheet",
    emoji: "📊",
    items: [
      {
        name: "Microsoft Excel",
        status: "Learning",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-plain.svg",
        details: "VLOOKUP · Filtering · Sorting · Conditional Formatting · Pivot Tables",
      },
    ],
  },
  {
    category: "Libraries",
    emoji: "📦",
    items: [
      { name: "Pandas", status: "Learning", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg" },
      { name: "NumPy",  status: "Learning", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg" },
    ],
  },
  {
    category: "Learning Next",
    emoji: "🚀",
    items: [
      { name: "Matplotlib", status: "Planned" },
      { name: "Flask",      status: "Planned", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg" },
      { name: "C",          status: "Planned", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg" },
      { name: "C++",        status: "Planned", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg" },
    ],
  },
  {
    category: "Tools",
    emoji: "🛠️",
    items: [
      { name: "GitHub",         status: "Learning", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" },
      { name: "VS Code",        status: "Learning", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" },
      { name: "Overleaf",       status: "Beginner" },
      { name: "MySQL Workbench",status: "Beginner", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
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
  show:   { opacity: 1, y: 0,  transition: { duration: 0.5 } },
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
              {/* Hover top accent */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Category header */}
              <div className="flex items-center gap-2.5 mb-5">
                <span className="text-xl">{category.emoji}</span>
                <h3 className="text-sm font-semibold text-zinc-300 group-hover:text-white transition-colors duration-300 uppercase tracking-wide">
                  {category.category}
                </h3>
              </div>

              {/* Skills list */}
              <div className="space-y-3">
                {category.items.map((skill, skillIdx) => (
                  <div key={skillIdx} className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        {skill.logo ? (
                          <Image
                            src={skill.logo}
                            alt={skill.name}
                            width={18}
                            height={18}
                            className="object-contain"
                            unoptimized
                          />
                        ) : (
                          <div className="w-[18px] h-[18px] rounded-sm bg-white/5 border border-white/10" />
                        )}
                        <span className="text-zinc-200 text-sm font-medium">{skill.name}</span>
                      </div>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold tracking-wide ${statusStyle[skill.status]}`}>
                        {skill.status}
                      </span>
                    </div>
                    {skill.details && (
                      <p className="text-xs text-zinc-600 leading-relaxed pl-[26px]">{skill.details}</p>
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
