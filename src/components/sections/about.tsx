"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "../section-wrapper";
import { SectionHeading } from "../ui/section-heading";
import { Timeline } from "../ui/timeline";

const timelineItems = [
  { year: "2024", title: "Started B.E Computer Engineering", subtitle: "Vasantdada Patil Pratishthan's COE" },
  { year: "2026", title: "ET Gen AI Hackathon — Semi-Finalist", subtitle: "The Economic Times Digital" },
  { year: "2026", title: "Winner — Obscure Code Conquest", subtitle: "Technetics 2K26" },
  { year: "2026", title: "Data Analytics Internship", subtitle: "Utkarsh Small Finance Bank" },
];

const bio = [
  `I'm a Computer Engineering student with a growing interest in data analytics, machine learning, and problem-solving. I enjoy understanding how data can be transformed into meaningful insights and am continuously building my skills in Python, SQL, Excel, Pandas, and NumPy through coursework, projects, and practical experience.`,
  `Currently, I'm working as a Data Analytics Intern at Utkarsh Small Finance Bank, where I analyse banking and weather datasets to study the relationship between rainfall patterns and repayment collection efficiency across JLG and Microfinance portfolios. My work involves cleaning and validating data, performing exploratory analysis, and developing rainfall-based analytical approaches that support portfolio risk assessment.`,
  `Beyond academics and my internship, I actively participate in coding competitions and technology events to challenge myself and learn from real-world problem-solving experiences. I was a Semi-Finalist at the ET Gen AI Hackathon 2026 and won Obscure Code Conquest at Technetics 2K26.`,
  `As someone at the beginning of my career, I'm focused on learning from every opportunity, improving my analytical skills, and building solutions that create meaningful impact.`,
];

const traits = [
  { text: "Data-Driven", style: "border-teal-500/15 bg-teal-500/5 text-teal-400" },
  { text: "Curious Learner", style: "border-zinc-500/15 bg-zinc-500/5 text-zinc-400" },
  { text: "Finance Enthusiast", style: "border-amber-500/15 bg-amber-500/5 text-amber-400" }
];

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <SectionWrapper>
        <SectionHeading title="About Me" />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-start mt-14">

          {/* Bio */}
          <div className="lg:col-span-3 space-y-5">
            {bio.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="text-zinc-400 leading-[1.9] text-[15px]"
              >
                {para}
              </motion.p>
            ))}

            {/* Trait chips */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.45, duration: 0.5 }}
              className="flex flex-wrap gap-2 pt-2"
            >
              {traits.map(t => (
                <span key={t.text} className={`text-xs px-3.5 py-1.5 rounded-full border font-medium ${t.style}`}>
                  {t.text}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 p-6 rounded-2xl glass-card"
          >
            <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-6 flex items-center gap-2">
              <span className="w-4 h-[1px] bg-teal-500 inline-block" />
              Journey
            </h3>
            <Timeline items={timelineItems} />
          </motion.div>
        </div>
      </SectionWrapper>
    </section>
  );
}
