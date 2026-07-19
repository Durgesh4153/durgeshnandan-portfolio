"use client";

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

export function SectionWrapper({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`max-w-6xl mx-auto px-6 ${className}`}
    >
      {children}
    </motion.div>
  );
}
