"use client";

import { Mail, Phone, Download, ExternalLink } from "lucide-react";
import { SectionWrapper } from "../section-wrapper";
import { SectionHeading } from "../ui/section-heading";
import Link from "next/link";
import { motion } from "framer-motion";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}

const contacts = [
  {
    icon: Mail,
    label: "Email",
    value: "durgeshnandan4153@gmail.com",
    href: "mailto:durgeshnandan4153@gmail.com",
    color: "group-hover:text-rose-400 group-hover:bg-rose-500/10 group-hover:border-rose-500/20",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 8169124990",
    href: "tel:+918169124990",
    color: "group-hover:text-sky-400 group-hover:bg-sky-500/10 group-hover:border-sky-500/20",
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-24">
      <SectionWrapper>
        <SectionHeading title="Get In Touch" subtitle="I'm always open to new opportunities and conversations." />

        <div className="mt-14 max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl glass-card overflow-hidden"
          >
            {/* Header */}
            <div className="px-8 pt-8 pb-6 border-b border-white/[0.06]">
              <p className="text-zinc-400 text-sm leading-relaxed">
                Whether it's a project collaboration, internship opportunity, or just a hello —
                feel free to reach out. I'll get back to you as soon as I can.
              </p>
            </div>

            {/* Contact rows */}
            <div className="p-6 space-y-2">
              {contacts.map((c, i) => {
                const Icon = c.icon;
                return (
                  <Link
                    key={i}
                    href={c.href}
                    className={`group flex items-center gap-4 p-4 rounded-xl border border-transparent hover:border-white/[0.08] hover:bg-white/[0.03] transition-all duration-200`}
                  >
                    <div className={`p-2.5 rounded-lg bg-white/[0.05] border border-white/[0.07] text-zinc-400 transition-all duration-200 ${c.color}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-zinc-600 mb-0.5 uppercase tracking-wider">{c.label}</p>
                      <p className="text-white text-sm font-medium truncate">{c.value}</p>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-zinc-700 group-hover:text-zinc-400 transition-colors" />
                  </Link>
                );
              })}

              {/* GitHub */}
              <Link
                href="https://github.com/Durgesh4153"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-4 rounded-xl border border-transparent hover:border-white/[0.08] hover:bg-white/[0.03] transition-all duration-200"
              >
                <div className="p-2.5 rounded-lg bg-white/[0.05] border border-white/[0.07] text-zinc-400 group-hover:text-white group-hover:bg-white/10 group-hover:border-white/20 transition-all duration-200">
                  <GithubIcon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-zinc-600 mb-0.5 uppercase tracking-wider">GitHub</p>
                  <p className="text-white text-sm font-medium">github.com/Durgesh4153</p>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-700 group-hover:text-zinc-400 transition-colors" />
              </Link>

              {/* LinkedIn */}
              <Link
                href="https://www.linkedin.com/in/durgesh-nandan/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-4 rounded-xl border border-transparent hover:border-white/[0.08] hover:bg-white/[0.03] transition-all duration-200"
              >
                <div className="p-2.5 rounded-lg bg-white/[0.05] border border-white/[0.07] text-zinc-400 group-hover:text-blue-400 group-hover:bg-blue-500/10 group-hover:border-blue-500/20 transition-all duration-200">
                  <LinkedinIcon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-zinc-600 mb-0.5 uppercase tracking-wider">LinkedIn</p>
                  <p className="text-white text-sm font-medium">linkedin.com/in/durgesh-nandan</p>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-700 group-hover:text-zinc-400 transition-colors" />
              </Link>
            </div>

            {/* Download resume */}
            <div className="px-6 pb-6">
              <a
                href="/resume.pdf"
                download
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-emerald-500 text-black font-semibold text-sm hover:bg-emerald-400 transition-colors duration-200 shadow-[0_0_24px_rgba(16,185,129,0.3)]"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
            </div>
          </motion.div>
        </div>
      </SectionWrapper>
    </section>
  );
}
