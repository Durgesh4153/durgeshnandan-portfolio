"use client";

import { motion } from "framer-motion";
import { Trophy, Star, Users } from "lucide-react";
import { SectionWrapper } from "../section-wrapper";
import { SectionHeading } from "../ui/section-heading";

const achievements = [
  {
    title: "Obscure Code Conquest",
    org: "Vasantdada Patil Pratishthan's COE",
    role: "Winner 🏆",
    detail: "Won 'The Order of Obscure Code' at Technetics 2K26 — a wizarding-themed technical conclave organized by the Dept. of Computer Engineering.",
    icon: Trophy,
    highlight: true,
    year: "2026",
  },
  {
    title: "ET Gen AI Hackathon",
    org: "The Economic Times Digital",
    role: "Semi-Finalist",
    detail: "Emerged as a Semi-Finalist in the ET-AI Hackathon 2026. Recognized for innovation, collaborative spirit, and commitment to building meaningful AI solutions.",
    icon: Star,
    highlight: false,
    year: "2026",
  },
  {
    title: "Quasar 4.0",
    org: "Technical Event",
    role: "Participant",
    detail: "Participated in Quasar 4.0, demonstrating competitive programming and problem-solving skills.",
    icon: Users,
    highlight: false,
    year: "2026",
  },
  {
    title: "Paradox",
    org: "Technical Event",
    role: "Participant",
    detail: "Took part in Paradox, challenging critical thinking and innovative approaches.",
    icon: Users,
    highlight: false,
    year: "2026",
  },
  {
    title: "Stranger Tech",
    org: "Technical Event",
    role: "Participant",
    detail: "Participated in Stranger Tech, exploring unconventional and emerging tech domains.",
    icon: Users,
    highlight: false,
    year: "2026",
  },
];

export default function AchievementsSection() {
  return (
    <section id="achievements" className="py-24">
      <SectionWrapper>
        <SectionHeading title="Achievements" subtitle="Competitions, hackathons, and recognitions." />

        <div className="mt-14 space-y-4">
          {achievements.map((ach, index) => {
            const Icon = ach.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: index * 0.08, duration: 0.5, ease: "easeOut" }}
                className={`relative group flex items-start gap-5 p-6 rounded-2xl border transition-all duration-300 overflow-hidden ${
                  ach.highlight
                    ? "border-emerald-500/30 bg-emerald-500/[0.04] hover:border-emerald-500/50 hover:shadow-[0_0_40px_-8px_rgba(16,185,129,0.25)]"
                    : "border-white/[0.07] bg-white/[0.02] hover:border-white/[0.12] hover:bg-white/[0.04]"
                }`}
              >
                {/* Glow blob for winner */}
                {ach.highlight && (
                  <div className="absolute -top-10 -left-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
                )}

                {/* Icon */}
                <div className={`shrink-0 p-3 rounded-xl border ${
                  ach.highlight
                    ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-400"
                    : "bg-white/5 border-white/10 text-zinc-400"
                }`}>
                  <Icon className="w-5 h-5" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className={`text-base font-semibold ${ach.highlight ? "text-white" : "text-zinc-200"}`}>
                      {ach.title}
                    </h3>
                    <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold border ${
                      ach.highlight
                        ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/25"
                        : "text-zinc-500 bg-white/5 border-white/10"
                    }`}>
                      {ach.role}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500 mb-2">{ach.org} · {ach.year}</p>
                  <p className="text-sm text-zinc-400 leading-relaxed">{ach.detail}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </SectionWrapper>
    </section>
  );
}
