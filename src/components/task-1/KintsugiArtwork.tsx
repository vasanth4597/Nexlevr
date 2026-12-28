"use client";

import React from "react";
import type { PillarId } from "@/data/task-1/nexlevrServices";

export function KintsugiHeroSculpture({ pulseActive }: { pulseActive?: boolean }) {
  return (
    <svg
      viewBox="0 0 560 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full select-none"
      role="img"
      aria-label="Nexlevr AI Innovation Core and autonomous agent constellation"
    >
      <defs>
        <filter id="gold-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5" result="blur1" />
          <feGaussianBlur stdDeviation="12" result="blur2" />
          <feMerge>
            <feMergeNode in="blur2" />
            <feMergeNode in="blur1" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <filter id="soft-pool" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="18" />
        </filter>

        <linearGradient id="celadon-glass" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d9efe4" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#A9CDBE" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#2c453d" stopOpacity="0.85" />
        </linearGradient>

        <linearGradient id="indigo-plate" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#17274d" />
          <stop offset="100%" stopColor="#091021" />
        </linearGradient>

        <linearGradient id="gold-beam" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffe599" />
          <stop offset="50%" stopColor="#F2B53A" />
          <stop offset="100%" stopColor="#c98512" />
        </linearGradient>

        <radialGradient id="core-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F2B53A" stopOpacity="0.75" />
          <stop offset="45%" stopColor="#A9CDBE" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#0B1325" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Deep Indigo Orbital Grid */}
      <circle
        cx="280"
        cy="205"
        r="160"
        stroke="#A9CDBE"
        strokeOpacity="0.1"
        strokeWidth="1"
        strokeDasharray="4 8"
      />
      <circle
        cx="280"
        cy="205"
        r="118"
        stroke="#F2B53A"
        strokeOpacity={pulseActive ? "0.45" : "0.2"}
        strokeWidth="1.2"
      />

      {/* Base Holographic Projection Pool */}
      <ellipse
        cx="280"
        cy="374"
        rx="165"
        ry="24"
        fill="url(#core-aura)"
        filter="url(#soft-pool)"
      />
      <ellipse
        cx="280"
        cy="376"
        rx="95"
        ry="9"
        fill="#F2B53A"
        opacity={pulseActive ? "0.55" : "0.3"}
        filter="url(#gold-glow)"
      />

      {/* Floating AI Innovation Core */}
      <g className="animate-float-slow">
        {/* Isometric Base Platform */}
        <path
          d="M280 264 L388 310 L280 356 L172 310 Z"
          fill="url(#indigo-plate)"
          stroke="#A9CDBE"
          strokeOpacity="0.3"
          strokeWidth="1.2"
        />
        <path
          d="M280 278 L362 312 L280 346 L198 312 Z"
          fill="#0B1325"
          stroke="#F2B53A"
          strokeOpacity={pulseActive ? "0.8" : "0.45"}
          strokeWidth="1.2"
        />

        {/* Central Glowing AI Neural Prism */}
        <path
          d="M280 98 L346 154 L322 238 L238 238 L214 154 Z"
          fill="url(#indigo-plate)"
          stroke="#A9CDBE"
          strokeWidth="1.5"
          strokeOpacity="0.55"
        />
        <path
          d="M280 98 L346 154 L280 198 L214 154 Z"
          fill="url(#celadon-glass)"
          opacity="0.85"
        />
        <path
          d="M280 198 L346 154 L322 238 L280 264 Z"
          fill="#132242"
          stroke="#F2B53A"
          strokeOpacity="0.5"
        />
        <path
          d="M280 198 L214 154 L238 238 L280 264 Z"
          fill="#182b52"
          stroke="#A9CDBE"
          strokeOpacity="0.4"
        />

        {/* Luminous Gold Neural Pathways */}
        <g filter="url(#gold-glow)">
          <path
            d="M280 98 L280 264"
            stroke="url(#gold-beam)"
            strokeWidth={pulseActive ? "3" : "2.2"}
          />
          <path
            d="M214 154 L280 198 L346 154"
            stroke="url(#gold-beam)"
            strokeWidth={pulseActive ? "2.8" : "2"}
          />
          <circle cx="280" cy="186" r={pulseActive ? "12" : "9"} fill="#F2B53A" />
          <circle cx="280" cy="186" r="4.5" fill="#fff6d6" />
        </g>

        {/* Satellite Agent Nodes */}
        {/* Left Node: Automate */}
        <g>
          <path
            d="M172 190 L214 176"
            stroke="#F2B53A"
            strokeWidth="1.5"
            strokeDasharray="3 4"
            opacity="0.8"
          />
          <rect
            x="114"
            y="162"
            width="64"
            height="48"
            rx="12"
            fill="#0f1930"
            stroke="#A9CDBE"
            strokeOpacity="0.45"
          />
          <circle cx="134" cy="186" r="5" fill="#F2B53A" filter="url(#gold-glow)" />
          <rect x="146" y="180" width="22" height="4" rx="2" fill="#A9CDBE" />
          <rect x="146" y="188" width="14" height="3" rx="1.5" fill="#A9CDBE" opacity="0.55" />
        </g>

        {/* Right Node: Build */}
        <g>
          <path
            d="M346 176 L390 190"
            stroke="#F2B53A"
            strokeWidth="1.5"
            strokeDasharray="3 4"
            opacity="0.8"
          />
          <rect
            x="384"
            y="162"
            width="64"
            height="48"
            rx="12"
            fill="#0f1930"
            stroke="#F2B53A"
            strokeOpacity="0.5"
          />
          <circle cx="404" cy="186" r="5" fill="#A9CDBE" />
          <rect x="416" y="180" width="22" height="4" rx="2" fill="#F2B53A" />
          <rect x="416" y="188" width="16" height="3" rx="1.5" fill="#A9CDBE" opacity="0.55" />
        </g>

        {/* Top Orbit Node: Elevate */}
        <g>
          <path
            d="M280 98 L280 66"
            stroke="#F2B53A"
            strokeWidth="1.5"
            opacity="0.85"
          />
          <circle
            cx="280"
            cy="52"
            r="14"
            fill="#0f1930"
            stroke="#F2B53A"
            strokeWidth="1.5"
          />
          <circle cx="280" cy="52" r="4.5" fill="#F2B53A" filter="url(#gold-glow)" />
        </g>
      </g>

      {/* Ambient Telemetry Sparks */}
      <g fill="#F2B53A" filter="url(#gold-glow)">
        <circle cx="148" cy="118" r="2" opacity="0.75" />
        <circle cx="418" cy="112" r="2.2" opacity="0.85" />
        <circle cx="404" cy="274" r="1.8" opacity="0.7" />
        <circle cx="158" cy="272" r="1.6" opacity="0.65" />
      </g>
    </svg>
  );
}

export function KintsugiPillarArtwork({ pillarId }: { pillarId: PillarId }) {
  const isAutomate = pillarId === "automate" || pillarId === "ai-product";
  const isBuild = pillarId === "build" || pillarId === "ai-engineering";

  return (
    <svg
      viewBox="0 0 220 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <filter id={`glow-${pillarId}`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id={`cel-${pillarId}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d4ede1" />
          <stop offset="55%" stopColor="#A9CDBE" />
          <stop offset="100%" stopColor="#426356" />
        </linearGradient>
      </defs>

      <rect width="220" height="150" rx="16" fill="#080f1e" />
      <ellipse cx="110" cy="126" rx="68" ry="12" fill="#F2B53A" opacity="0.14" />

      {isAutomate && (
        <g>
          {/* AI Agent Neural Mesh */}
          <circle cx="62" cy="74" r="14" fill="#0f1930" stroke="#A9CDBE" strokeWidth="2" />
          <circle cx="110" cy="46" r="16" fill="#0f1930" stroke="#F2B53A" strokeWidth="2" />
          <circle cx="158" cy="74" r="14" fill="#0f1930" stroke="#A9CDBE" strokeWidth="2" />
          <circle cx="110" cy="104" r="14" fill="#0f1930" stroke="#A9CDBE" strokeWidth="2" />
          <g filter={`url(#glow-${pillarId})`}>
            <path
              d="M62 74 L110 46 L158 74 L110 104 Z"
              stroke="#F2B53A"
              strokeWidth="1.8"
            />
            <circle cx="110" cy="46" r="5" fill="#F2B53A" />
            <circle cx="62" cy="74" r="3.5" fill="#A9CDBE" />
            <circle cx="158" cy="74" r="3.5" fill="#A9CDBE" />
            <circle cx="110" cy="104" r="3.5" fill="#ffe599" />
          </g>
        </g>
      )}

      {isBuild && (
        <g>
          {/* Stacked Modular AI Product Architecture */}
          <path
            d="M56 96 L110 74 L164 96 L110 118 Z"
            fill={`url(#cel-${pillarId})`}
            opacity="0.65"
          />
          <path
            d="M56 76 L110 54 L164 76 L110 98 Z"
            fill={`url(#cel-${pillarId})`}
            opacity="0.85"
          />
          <path
            d="M56 56 L110 34 L164 56 L110 78 Z"
            fill={`url(#cel-${pillarId})`}
          />
          <g filter={`url(#glow-${pillarId})`}>
            <path
              d="M110 34 L110 118 M56 76 L110 98 L164 76"
              stroke="#F2B53A"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="110" cy="56" r="4.5" fill="#ffe599" />
          </g>
        </g>
      )}

      {!isAutomate && !isBuild && (
        <g>
          {/* Orbital Brand & Growth Prism */}
          <ellipse
            cx="110"
            cy="74"
            rx="56"
            ry="22"
            transform="rotate(-18 110 74)"
            stroke="#A9CDBE"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <path
            d="M110 26 L146 72 L110 118 L74 72 Z"
            fill={`url(#cel-${pillarId})`}
          />
          <g filter={`url(#glow-${pillarId})`}>
            <path
              d="M110 26 L110 118 M74 72 L146 72"
              stroke="#F2B53A"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="110" cy="72" r="5" fill="#ffe599" />
            <circle cx="158" cy="54" r="3" fill="#F2B53A" />
          </g>
        </g>
      )}
    </svg>
  );
}
