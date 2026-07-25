"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionWrapper } from "../section-wrapper";
import { SectionHeading } from "../ui/section-heading";

const educationItems = [
  {
    period: "2024 – Present",
    degree: "B.E. Computer Engineering",
    institution: "Vasantdada Patil Pratishthan's College of Engineering and Visual Arts",
    logo: "/logos/vppcoe.png",
    logoBg: "bg-white",
    active: true,
  },
  {
    period: "Completed",
    degree: "School Education",
    institution: "Rashtriya Military School, Chail",
    logo: "/logos/rms.png",
    logoBg: "bg-white",
    active: false,
  },
];

export default function EducationSection() {
  return (
    <section id="education" className="py-24">
      <SectionWrapper>
        <SectionHeading title="Education" subtitle="My academic background." />

        <div className="mt-14 max-w-2xl space-y-5">
          {educationItems.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group flex items-start gap-5 p-6 rounded-2xl glass-card overflow-hidden relative"
            >
              {/* Top accent */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Logo */}
              <div className={`shrink-0 w-14 h-14 rounded-xl overflow-hidden border border-white/10 ${edu.logoBg} p-1`}>
                <Image
                  src={edu.logo}
                  alt={edu.institution}
                  width={56}
                  height={56}
                  className="object-contain w-full h-full"
                />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <h3 className="text-base font-bold text-white group-hover:text-emerald-400 transition-colors">
                    {edu.degree}
                  </h3>
                  {edu.active && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold uppercase tracking-wide">
                      Current
                    </span>
                  )}
                </div>
                <p className="text-zinc-400 text-sm leading-snug">{edu.institution}</p>
                <p className="text-zinc-600 text-xs mt-1.5 font-medium">{edu.period}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>
    </section>
  );
}
