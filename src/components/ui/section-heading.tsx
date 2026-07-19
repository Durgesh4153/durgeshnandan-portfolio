"use client";

export function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-12">
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
        {title}<span className="text-emerald-500">.</span>
      </h2>
      {subtitle && (
        <p className="text-zinc-400 max-w-2xl text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
