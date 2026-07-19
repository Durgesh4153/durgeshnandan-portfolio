"use client";

import { SectionWrapper } from "../section-wrapper";
import { SectionHeading } from "../ui/section-heading";
import { Timeline } from "../ui/timeline";

export function About() {
  const timelineItems = [
    { year: "2024", title: "Started B.E Computer Engineering" },
    { year: "2026", title: "ET Gen AI Hackathon" },
    { year: "2026", title: "Winner - Obscure Code" },
    { year: "2026", title: "Data Analytics Internship, Utkarsh Small Finance Bank" },
  ];

  return (
    <section id="about" className="py-24 relative">
      <SectionWrapper>
        <SectionHeading title="About Me" />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start mt-12">
          <div className="space-y-6 text-zinc-400 leading-relaxed text-lg">
            <p>
              I am a <span className="text-emerald-500 font-medium">Computer Engineering student</span> with a strong passion for exploring technology. I am currently focusing on learning <span className="text-emerald-500 font-medium">Python</span> and building practical projects that challenge my problem-solving skills.
            </p>
            <p>
              Recently, I have been gaining hands-on industry experience as a <span className="text-emerald-500 font-medium">Data Analytics intern at Utkarsh Small Finance Bank</span>. My interests lie at the intersection of software development, data analytics, and AI-assisted development.
            </p>
            <p>
              I thrive in competitive environments and have actively participated in events like the <span className="text-emerald-500 font-medium">ET Gen AI Hackathon</span>. I also won the <span className="text-emerald-500 font-medium">Obscure Code</span> competition, showcasing my dedication to learning by building. I'm always eager to take on new challenges and continuously improve my skills.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)]">
            <h3 className="text-xl font-semibold text-white mb-8">Journey</h3>
            <Timeline items={timelineItems} />
          </div>
        </div>
      </SectionWrapper>
    </section>
  );
}
