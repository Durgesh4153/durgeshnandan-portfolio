"use client";

export function AnimatedGrid() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Fine grid — brighter lines */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:36px_36px]"
        style={{
          maskImage: "radial-gradient(ellipse 110% 70% at 50% 0%, #000 45%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 110% 70% at 50% 0%, #000 45%, transparent 100%)",
        }}
      />
      {/* Vertical emerald beam from top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-72 bg-gradient-to-b from-emerald-400/40 to-transparent" />
      {/* Soft ambient orbs */}
      <div className="absolute top-1/3 left-1/4  w-96 h-96 rounded-full bg-emerald-500/[0.03] blur-[100px]" />
      <div className="absolute top-2/3 right-1/4 w-80 h-80 rounded-full bg-indigo-500/[0.04]  blur-[100px]" />
    </div>
  );
}
