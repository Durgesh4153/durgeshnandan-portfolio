"use client";

export function AnimatedGrid() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Fine grid */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px]"
        style={{
          maskImage: "radial-gradient(ellipse 100% 80% at 50% 0%, #000 40%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 100% 80% at 50% 0%, #000 40%, transparent 100%)",
        }}
      />
      {/* Emerald center dot */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-80 bg-gradient-to-b from-emerald-500/30 to-transparent" />
    </div>
  );
}
