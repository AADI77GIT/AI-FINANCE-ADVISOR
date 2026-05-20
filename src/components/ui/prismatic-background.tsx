"use client";

import { PrismaticBurst, type PrismaticBurstProps } from "@/components/ui/prismatic-burst";
import { PRISMATIC_PALETTE } from "@/lib/prismatic-theme";

type PrismaticBackgroundProps = {
  /** Full viewport vs softer app chrome */
  variant?: "hero" | "app";
  className?: string;
} & Partial<Pick<PrismaticBurstProps, "intensity" | "speed" | "distort" | "rayCount" | "animationType">>;

const presets = {
  hero: {
    intensity: 1.8,
    speed: 0.4,
    distort: 1.2,
    rayCount: 32,
    animationType: "rotate3d" as const,
    overlay: "bg-[#1A1A1B]/20",
  },
  app: {
    intensity: 1.1,
    speed: 0.35,
    distort: 0.8,
    rayCount: 28,
    animationType: "hover" as const,
    overlay: "bg-[#1A1A1B]/72",
  },
};

export function PrismaticBackground({
  variant = "hero",
  className = "",
  intensity,
  speed,
  distort,
  rayCount,
  animationType,
}: PrismaticBackgroundProps) {
  const preset = presets[variant];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#1A1A1B] ${className}`}
    >
      <PrismaticBurst
        animationType={animationType ?? preset.animationType}
        intensity={intensity ?? preset.intensity}
        speed={speed ?? preset.speed}
        distort={distort ?? preset.distort}
        rayCount={rayCount ?? preset.rayCount}
        mixBlendMode="lighten"
        colors={[...PRISMATIC_PALETTE]}
        hoverDampness={0.25}
      />
      <div className={`absolute inset-0 ${preset.overlay}`} />
    </div>
  );
}
