"use client";

import { Mail, Phone, Download } from "lucide-react";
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

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}

export default function ContactSection() {
  const contacts = [
    { icon: Mail, label: "Email", value: "durgeshnandan4153@gmail.com", href: "mailto:durgeshnandan4153@gmail.com", isLucide: true },
    { icon: Phone, label: "Phone", value: "+91 8169124990", href: "tel:+918169124990", isLucide: true },
  ];

  return (
    <section id="contact" className="py-20">
      <SectionWrapper>
        <SectionHeading title="Get In Touch" subtitle="Let's connect and build something together" />
        
        <div className="max-w-2xl mx-auto mt-12">
          <div className="p-8 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm">
            <div className="space-y-4">
              {contacts.map((contact, i) => {
                const Icon = contact.icon;
                return (
                  <Link 
                    key={i} 
                    href={contact.href}
                    target="_blank"
                    rel="noopener noreferrer" 
                    className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/10 group"
                  >
                    <div className="p-3 rounded-lg bg-white/5 text-zinc-400 group-hover:text-emerald-500 group-hover:bg-emerald-500/10 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-zinc-500 mb-0.5">{contact.label}</p>
                      <p className="text-white font-medium">{contact.value}</p>
                    </div>
                  </Link>
                );
              })}

              {/* GitHub */}
              <Link 
                href="https://github.com/Durgesh4153"
                target="_blank"
                rel="noopener noreferrer" 
                className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/10 group"
              >
                <div className="p-3 rounded-lg bg-white/5 text-zinc-400 group-hover:text-emerald-500 group-hover:bg-emerald-500/10 transition-colors">
                  <GithubIcon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-zinc-500 mb-0.5">GitHub</p>
                  <p className="text-white font-medium">github.com/durgesh4153</p>
                </div>
              </Link>

              {/* LinkedIn */}
              <Link 
                href="https://www.linkedin.com/in/durgesh-nandan/"
                target="_blank"
                rel="noopener noreferrer" 
                className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/10 group"
              >
                <div className="p-3 rounded-lg bg-white/5 text-zinc-400 group-hover:text-emerald-500 group-hover:bg-emerald-500/10 transition-colors">
                  <LinkedinIcon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-zinc-500 mb-0.5">LinkedIn</p>
                  <p className="text-white font-medium">linkedin.com/in/durgesh-nandan</p>
                </div>
              </Link>
            </div>
            
            <div className="mt-8 pt-8 border-t border-white/10 flex justify-center">
              <a href="/resume.pdf" download className="flex items-center gap-2 px-6 py-3 rounded-lg bg-emerald-500 text-black font-semibold hover:bg-emerald-400 transition-colors shadow-[0_0_20px_-5px_rgba(16,185,129,0.4)]">
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </section>
  );
}
