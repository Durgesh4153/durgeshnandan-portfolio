"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import { SectionWrapper } from "../section-wrapper";
import { SectionHeading } from "../ui/section-heading";

interface SkillItem {
  name: string;
  logo?: string;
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
      { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
      { name: "SQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg" },
    ],
  },
  {
    category: "Analytics",
    emoji: "📊",
    items: [
      { name: "Excel" },
      { name: "Pandas", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg" },
      { name: "NumPy", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg" },
      { name: "Data Analysis" },
      { name: "Data Visualisation" },
    ],
  },
  {
    category: "Finance",
    emoji: "💰",
    items: [
      { name: "Risk Analytics" },
      { name: "Portfolio Analysis" },
      { name: "Banking Analytics" },
      { name: "Microfinance" },
    ],
  },
  {
    category: "Tools",
    emoji: "🛠️",
    items: [
      { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
      { name: "Jupyter Notebook", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jupyter/jupyter-original.svg" },
      { name: "VS Code", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" },
    ],
  },
];

const container: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <SectionWrapper>
        <SectionHeading title="Skills & Expertises" />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-14"
        >
          {skillsData.map((category, idx) => (
            <motion.div
              key={idx}
              variants={item}
              className="group relative p-6 rounded-xl glass-card overflow-hidden"
            >
              {/* Hover top accent line */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-teal-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Category Header */}
              <div className="flex items-center gap-2.5 mb-5 border-b border-white/[0.04] pb-3">
                <span className="text-lg">{category.emoji}</span>
                <h3 className="text-sm font-semibold text-zinc-300 group-hover:text-white transition-colors uppercase tracking-wider">
                  {category.category}
                </h3>
              </div>

              {/* Skills List */}
              <div className="space-y-3.5">
                {category.items.map((skill, skillIdx) => (
                  <div key={skillIdx} className="flex items-center gap-3">
                    {skill.logo ? (
                      <div className="w-[18px] h-[18px] flex items-center justify-center rounded-sm overflow-hidden bg-white/5 p-0.5 shrink-0">
                        <Image
                          src={skill.logo}
                          alt={skill.name}
                          width={16}
                          height={16}
                          className="object-contain"
                          unoptimized
                        />
                      </div>
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-500/50 shrink-0 mx-1.5" />
                    )}
                    <span className="text-zinc-300 text-sm font-medium leading-none">
                      {skill.name}
                    </span>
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
