"use client";

interface TimelineItem {
  year: string;
  title: string;
  subtitle?: string;
}

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <div className="relative border-l border-white/10 ml-3 pl-8 py-4 space-y-8">
      {items.map((item, index) => (
        <div key={index} className="relative">
          <div className="absolute -left-[41px] top-1 h-4 w-4 rounded-full bg-teal-500/20 border border-teal-500 flex items-center justify-center">
            <div className="h-1.5 w-1.5 rounded-full bg-teal-500" />
          </div>
          <div className="flex flex-col gap-1 font-sans">
            <span className="text-xs text-teal-400 font-mono font-semibold tracking-wider">{item.year}</span>
            <h4 className="text-base font-semibold text-white">{item.title}</h4>
            {item.subtitle && (
              <span className="text-zinc-400 text-sm">{item.subtitle}</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
