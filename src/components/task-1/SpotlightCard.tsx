"use client";

import React, { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import type { ServicePillar } from "@/data/task-1/nexlevrServices";
import { KintsugiPillarArtwork } from "./KintsugiArtwork";

interface SpotlightCardProps {
  pillar: ServicePillar;
  isSelected: boolean;
  onSelect: () => void;
  onConfigure: () => void;
}

export function SpotlightCard({
  pillar,
  isSelected,
  onSelect,
  onConfigure,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={cardRef}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-[#0f1930]/85 p-5 backdrop-blur-md transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B53A] ${
        isSelected
          ? pillar.ringClass
          : "border-[#A9CDBE]/15 hover:border-[#F2B53A]/45 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(242,181,58,0.12)]"
      }`}
    >
      {/* Molten Gold Cursor-Tracking Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: isHovered || isSelected ? 1 : 0,
          background: `radial-gradient(360px circle at ${
            isHovered ? `${coords.x}px ${coords.y}px` : "50% 0%"
          }, rgba(242, 181, 58, 0.16), transparent 65%)`,
        }}
      />

      {/* Top luminous gold hairline when selected */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-6 top-0 h-px transition-opacity duration-300 ${
          isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-60"
        }`}
        style={{
          background:
            "linear-gradient(90deg, transparent, #F2B53A, transparent)",
        }}
      />

      <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center">
        <div className="sm:col-span-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-wider uppercase ${pillar.badgeClass}`}
              >
                {pillar.eyebrow}
              </span>
              <span className="font-mono text-[11px] text-[#A9CDBE]/45">
                /{pillar.index}
              </span>
            </div>

            <h3 className="mt-3 font-serif text-xl font-medium tracking-tight text-[#A9CDBE] group-hover:text-white transition-colors">
              {pillar.title}
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#A9CDBE]/70 line-clamp-3">
              {pillar.tagline}
            </p>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelect();
                onConfigure();
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wider uppercase text-[#F2B53A] transition hover:text-[#ffe599]"
            >
              <span>{pillar.ctaLabel}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* Kintsugi 3D Artwork Box */}
        <div className="sm:col-span-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#A9CDBE]/15 bg-[#080f1e] transition-colors group-hover:border-[#F2B53A]/35">
            <KintsugiPillarArtwork pillarId={pillar.id} />
          </div>
        </div>
      </div>
    </div>
  );
}
