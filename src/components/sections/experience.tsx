"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "../section-wrapper";
import { SectionHeading } from "../ui/section-heading";
import { Building2, Calendar, MapPin } from "lucide-react";

export function Experience() {
  const responsibilities = [
    "Cleaning datasets using Excel",
    "Using VLOOKUP",
    "Data validation",
    "Sorting",
    "Filtering",
    "Removing duplicates",
    "Learning data analytics workflows",
    "Working with Pandas and NumPy",
  ];

  const listContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 },
    },
  };

  const listItem = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 },
  };

  return (
    <section id="experience" className="py-24 relative">
      <SectionWrapper>
        <SectionHeading title="Experience" />
        
        <div className="max-w-4xl mx-auto mt-12">
          <div className="relative pl-8 md:pl-0">
            {/* Timeline Line */}
            <div className="absolute left-[11px] md:left-[50%] md:-translate-x-[0.5px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-emerald-500/50 via-emerald-500/10 to-transparent"></div>

            {/* Experience Item */}
            <div className="relative md:w-1/2 md:pr-12 md:ml-0 md:text-right">
              {/* Timeline Dot */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, type: "spring" }}
                className="absolute left-[-29px] md:left-auto md:right-[-6.5px] top-1.5 w-4 h-4 rounded-full bg-black border-2 border-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)] z-10"
              />
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className="p-8 rounded-2xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] hover:bg-[rgba(255,255,255,0.04)] hover:border-[rgba(255,255,255,0.15)] transition-all group"
              >
                <div className="flex flex-col md:items-end gap-4 mb-6">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                      Data Analytics Intern
                    </h3>
                    <div className="flex flex-wrap items-center md:justify-end gap-x-4 gap-y-2 mt-2 text-zinc-400 text-sm">
                      <div className="flex items-center gap-1.5">
                        <Building2 size={14} className="text-emerald-500" />
                        <span>Utkarsh Small Finance Bank</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar size={14} className="text-emerald-500" />
                        <span>June 2026 – Present</span>
                      </div>
                    </div>
                  </div>
                </div>

                <motion.ul
                  variants={listContainer}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className="space-y-3 text-left"
                >
                  {responsibilities.map((item, idx) => (
                    <motion.li
                      key={idx}
                      variants={listItem}
                      className="flex items-start gap-3 text-zinc-300"
                    >
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500/50 flex-shrink-0"></span>
                      <span className="leading-relaxed">{item}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </section>
  );
}
