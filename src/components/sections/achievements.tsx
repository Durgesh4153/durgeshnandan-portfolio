"use client";

import { Trophy, Award } from "lucide-react";
import { SectionWrapper } from "../section-wrapper";
import { SectionHeading } from "../ui/section-heading";

export default function AchievementsSection() {
  const achievements = [
    {
      title: "Obscure Code",
      role: "Winner",
      icon: Trophy,
      highlight: true
    },
    {
      title: "ET Gen AI Hackathon",
      role: "Participant",
      icon: Award,
      highlight: false
    },
    {
      title: "Quasar 4.0",
      role: "Participant",
      icon: Award,
      highlight: false
    },
    {
      title: "Paradox",
      role: "Participant",
      icon: Award,
      highlight: false
    },
    {
      title: "Stranger Tech",
      role: "Participant",
      icon: Award,
      highlight: false
    }
  ];

  return (
    <section id="achievements" className="py-20">
      <SectionWrapper>
        <SectionHeading title="Achievements" subtitle="Milestones and recognitions" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
          {achievements.map((ach, index) => {
            const Icon = ach.icon;
            return (
              <div 
                key={index} 
                className={`flex flex-col p-6 rounded-2xl border bg-white/[0.03] transition-all duration-300 ${
                  ach.highlight 
                    ? "border-emerald-500/30 hover:border-emerald-500 hover:shadow-[0_0_20px_-5px_rgba(16,185,129,0.15)]" 
                    : "border-white/10 hover:border-white/20 hover:bg-white/[0.05]"
                }`}
              >
                <div className={`p-3 w-fit rounded-xl mb-4 ${ach.highlight ? "bg-emerald-500/10" : "bg-white/5"}`}>
                  <Icon className={`w-6 h-6 ${ach.highlight ? "text-emerald-500" : "text-zinc-400"}`} />
                </div>
                <h4 className="text-lg font-semibold text-white mb-1">{ach.title}</h4>
                <span className={`text-sm font-medium ${ach.highlight ? "text-emerald-500" : "text-zinc-500"}`}>
                  {ach.role}
                </span>
              </div>
            );
          })}
        </div>
      </SectionWrapper>
    </section>
  );
}
