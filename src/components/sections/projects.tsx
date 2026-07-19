"use client";

import { ExternalLink, Code } from "lucide-react";
import { SectionWrapper } from "../section-wrapper";
import { SectionHeading } from "../ui/section-heading";
import Link from "next/link";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
  );
}
export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20">
      <SectionWrapper>
        <SectionHeading title="Projects" subtitle="Some of my recent work" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">

          {/* ================= ET Concierge ================= */}

          <div className="group relative rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all hover:border-emerald-500/50 hover:shadow-[0_0_30px_-5px_rgba(16,185,129,0.15)] flex flex-col h-full">

            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-emerald-500/10 rounded-lg">
                <Code className="w-6 h-6 text-emerald-500" />
              </div>

              <span className="px-3 py-1 text-xs font-medium text-emerald-500 bg-emerald-500/10 rounded-full border border-emerald-500/20">
                Solo Project
              </span>
            </div>

            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-500 transition-colors">
              Financial ET Concierge
            </h3>

            <p className="text-zinc-400 text-sm mb-3 leading-relaxed">
              Solo-built a multi-agent AI financial assistant for the ET ecosystem
              using Angular 19, Gemini 1.5 Flash and AI-assisted development with
              Antigravity.
            </p>

            <div className="text-zinc-400 text-sm mb-4 space-y-1">
              <p className="text-zinc-300 text-xs font-medium uppercase tracking-wider mb-2">
                Specialized Agents
              </p>

              <div className="flex flex-wrap gap-1.5">
                {[
                  "Concierge",
                  "Life Navigator",
                  "Cross Sell",
                  "Marketplace",
                ].map((agent) => (
                  <span
                    key={agent}
                    className="px-2 py-0.5 text-xs text-emerald-400/80 bg-emerald-500/5 rounded border border-emerald-500/10"
                  >
                    {agent}
                  </span>
                ))}
              </div>
            </div>

            <div className="text-zinc-400 text-sm mb-4 space-y-1.5">
              <p className="text-zinc-300 text-xs font-medium uppercase tracking-wider mb-2">
                Key Features
              </p>

              <ul className="space-y-1">
                {[
                  "Live SENSEX/NIFTY grounding",
                  "Vector-based intent matching",
                  "Structured financial responses",
                  "Responsive UI",
                ].map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-xs text-zinc-400"
                  >
                    <span className="w-1 h-1 rounded-full bg-emerald-500/50"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2 mb-6 mt-auto">
              {["Angular", "Gemini", "TypeScript", "Tailwind"].map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-xs text-zinc-300 bg-white/5 rounded-md border border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-4">

              <Link
                href="https://github.com/Durgesh4153/et_genai_conceirge"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </Link>

            </div>
          </div>

          {/* ================= Agriculture ================= */}

          <div className="group relative rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all hover:border-blue-500/50 hover:shadow-[0_0_30px_-5px_rgba(59,130,246,0.15)] flex flex-col h-full">

            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <Code className="w-6 h-6 text-blue-500" />
              </div>

              <span className="px-3 py-1 text-xs font-medium text-blue-500 bg-blue-500/10 rounded-full border border-blue-500/20">
                Team Project
              </span>
            </div>

            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-500 transition-colors">
              AI-based Agriculture Irrigation System
            </h3>

            <p className="text-zinc-400 text-sm mb-4 leading-relaxed flex-grow">
              Worked in a four-member team to build a multi-modal AI farming
              assistant integrating IoT sensors including soil moisture, NPK,
              VOC and temperature sensors. Used AI-assisted irrigation guidance
              and Tinkercad simulation.
            </p>

            <div className="flex flex-wrap gap-2 mt-auto">
              {["IoT", "Tinkercad", "AI"].map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-xs text-zinc-300 bg-white/5 rounded-md border border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>

          </div>

        </div>
      </SectionWrapper>
    </section>
  );
}