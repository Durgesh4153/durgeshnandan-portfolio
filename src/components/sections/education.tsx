"use client";

import { GraduationCap, School } from "lucide-react";
import { SectionWrapper } from "../section-wrapper";
import { SectionHeading } from "../ui/section-heading";

export default function EducationSection() {
  return (
    <section id="education" className="py-20">
      <SectionWrapper>
        <SectionHeading title="Education" subtitle="My academic background" />
        
        <div className="mt-12 space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
          {/* Item 1 */}
          <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-emerald-500/30 bg-black text-emerald-500 shadow-[0_0_20px_-5px_rgba(16,185,129,0.5)] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
              <GraduationCap className="w-5 h-5" />
            </div>
            
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-emerald-500/30 transition-colors">
              <div className="flex flex-col gap-1 mb-3">
                <span className="text-xs font-semibold text-emerald-500 tracking-wider uppercase">2024 - Present</span>
                <h3 className="text-lg font-bold text-white">B.E Computer Engineering</h3>
                <h4 className="text-zinc-400 text-sm">Vasantdada Patil Pratishthan's College of Engineering and Visual Arts</h4>
              </div>
            </div>
          </div>

          {/* Item 2 */}
          <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-black text-zinc-400 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
              <School className="w-5 h-5" />
            </div>
            
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-white/30 transition-colors">
              <div className="flex flex-col gap-1 mb-3">
                <h3 className="text-lg font-bold text-white">School Education</h3>
                <h4 className="text-zinc-400 text-sm">Rashtriya Military School, Chail</h4>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </section>
  );
}
