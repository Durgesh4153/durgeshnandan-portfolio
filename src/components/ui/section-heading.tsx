"use client";

export function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-2">
      <div className="section-divider" />
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
        {title}<span className="text-emerald-500">.</span>
      </h2>
      {subtitle && (
        <p className="mt-3 text-zinc-500 max-w-xl text-sm leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
