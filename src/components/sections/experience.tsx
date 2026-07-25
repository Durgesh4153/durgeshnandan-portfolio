"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { SectionWrapper } from "../section-wrapper";
import { SectionHeading } from "../ui/section-heading";
import { Calendar } from "lucide-react";

const responsibilities = [
  "Analysed the influence of rainfall variability on repayment collection efficiency for JLG and Microfinance portfolios using historical weather and collections data.",
  "Evaluated multiple risk assessment methodologies, including lag-based, cumulative, non-cumulative, and rainfall anomaly analyses, to identify the most predictive indicators of repayment performance.",
  "Assessed seasonal risk by focusing on Kharif and post-monsoon periods, uncovering weather-driven repayment patterns across different regions.",
  "Produced data-driven risk insights that helped identify vulnerable geographies and supported proactive portfolio monitoring by the Risk Management team.",
];

const listContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};
const listItem = {
  hidden: { opacity: 0, x: -16 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5 } },
};

export function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <SectionWrapper>
        <SectionHeading title="Experience" />

        <div className="max-w-3xl mx-auto mt-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group relative p-7 rounded-2xl glass-card overflow-hidden"
          >
            {/* Hover top accent */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-purple-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Header */}
            <div className="flex items-start gap-5 mb-7">
              {/* Logo */}
              <div className="shrink-0 w-14 h-14 rounded-xl overflow-hidden border border-white/10 bg-[#7B2FBE]">
                <Image
                  src="/logos/utkarsh.png"
                  alt="Utkarsh Small Finance Bank"
                  width={56}
                  height={56}
                  className="object-cover w-full h-full"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors">
                  Data Analytics Intern
                </h3>
                <p className="text-zinc-300 text-sm font-medium mt-0.5">
                  Utkarsh Small Finance Bank
                </p>
                <div className="flex items-center gap-1.5 mt-1.5 text-zinc-500 text-xs">
                  <Calendar size={11} />
                  <span>June 2026 – Present</span>
                  <span className="mx-1">·</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-semibold uppercase tracking-wide">
                    Active
                  </span>
                </div>
              </div>
            </div>

            {/* Bullet points */}
            <motion.ul
              variants={listContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="space-y-4"
            >
              {responsibilities.map((point, idx) => (
                <motion.li
                  key={idx}
                  variants={listItem}
                  className="flex items-start gap-3 text-zinc-400 text-sm leading-relaxed"
                >
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-purple-400/60 flex-shrink-0" />
                  <span>{point}</span>
                </motion.li>
              ))}
            </motion.ul>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-6 pt-5 border-t border-white/[0.06]">
              {["Python", "Excel", "Data Analytics", "Risk Assessment", "Pandas", "NumPy"].map(tag => (
                <span key={tag} className="text-[10px] px-2.5 py-1 rounded-full border border-white/10 bg-white/[0.04] text-zinc-400 font-medium">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </SectionWrapper>
    </section>
  );
}
