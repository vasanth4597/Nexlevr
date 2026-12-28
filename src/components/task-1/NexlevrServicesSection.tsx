"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Briefcase,
  Check,
  CheckCircle2,
  Cpu,
  GraduationCap,
  Layers,
  Menu,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Terminal,
  Wand2,
  X,
} from "lucide-react";
import {
  BUSINESS_PILLARS,
  LEARNER_PILLARS,
  type AudienceMode,
  type PillarId,
  type ServicePillar,
} from "@/data/task-1/nexlevrServices";
import { SpotlightCard } from "./SpotlightCard";
import { KintsugiHeroSculpture } from "./KintsugiArtwork";

const PILLAR_ICONS: Record<PillarId, React.ReactNode> = {
  automate: <Bot className="h-5 w-5" />,
  build: <Cpu className="h-5 w-5" />,
  elevate: <Wand2 className="h-5 w-5" />,
  "ai-product": <Layers className="h-5 w-5" />,
  "ai-engineering": <Terminal className="h-5 w-5" />,
  "brand-growth": <Sparkles className="h-5 w-5" />,
};

const TIMELINES = [
  { id: "sprint", label: "2-Week Sprint" },
  { id: "build", label: "6-Week Build" },
  { id: "partner", label: "Growth Retainer" },
] as const;

export function NexlevrServicesSection() {
  const [mode, setMode] = useState<AudienceMode>("business");
  const pillars = mode === "business" ? BUSINESS_PILLARS : LEARNER_PILLARS;

  const [selectedId, setSelectedId] = useState<PillarId>(pillars[0].id);
  const activeIndex = Math.max(
    0,
    pillars.findIndex((p) => p.id === selectedId)
  );
  const activePillar: ServicePillar = pillars[activeIndex] ?? pillars[0];

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pulseGold, setPulseGold] = useState(false);
  const [heroTilt, setHeroTilt] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });

  // Automate simulator state
  const [simRunning, setSimRunning] = useState(false);
  const [simStep, setSimStep] = useState<number>(4);

  // Build architecture selector state
  const [activeArchId, setActiveArchId] = useState<string>("copilot");

  // Elevate brand preset state
  const [activeBrandId, setActiveBrandId] = useState<string>("identity");

  // Learner proof-of-work checklist state
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({
    p1: true,
    e1: true,
    b1: true,
  });

  // Scope Configurator drawer state
  const [showConfigurator, setShowConfigurator] = useState(false);
  const [selectedTimeline, setSelectedTimeline] = useState<string>("sprint");
  const [teamFocus, setTeamFocus] = useState<string>("Growth & Ops");
  const [requestSent, setRequestSent] = useState(false);

  const handleModeChange = (nextMode: AudienceMode) => {
    setMode(nextMode);
    const nextList =
      nextMode === "business" ? BUSINESS_PILLARS : LEARNER_PILLARS;
    setSelectedId(nextList[0].id);
    setShowConfigurator(false);
    setRequestSent(false);
  };

  const stepPillar = (direction: -1 | 1) => {
    const nextIdx = (activeIndex + direction + pillars.length) % pillars.length;
    setSelectedId(pillars[nextIdx].id);
    setRequestSent(false);
  };

  useEffect(() => {
    if (!simRunning || simStep >= 4) return;
    const timer = setTimeout(() => {
      setSimStep((prev) => {
        const next = prev + 1;
        if (next >= 4) {
          setSimRunning(false);
        }
        return next;
      });
    }, 550);
    return () => clearTimeout(timer);
  }, [simRunning, simStep]);

  const startSimulation = () => {
    setSimStep(0);
    setSimRunning(true);
  };

  const toggleTask = (id: string) => {
    setCompletedTasks((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const activeTasks = activePillar.learnerTasks ?? [];
  const totalXp = activeTasks.reduce((acc, t) => acc + t.xp, 0);
  const earnedXp = activeTasks.reduce(
    (acc, t) => acc + (completedTasks[t.id] ? t.xp : 0),
    0
  );
  const progressPct = totalXp > 0 ? Math.round((earnedXp / totalXp) * 100) : 0;

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0B1325] text-[#e6f0ec]">
      {/* Ambient Indigo + Gold + Celadon Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-[#A9CDBE]/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-24 h-[460px] w-[460px] rounded-full bg-[#F2B53A]/10 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-20 pt-5 sm:px-6 lg:px-8">
        {/* Editorial Minimalist Header (Reference: NAOSU) */}
        <header className="relative border-b border-[#A9CDBE]/12 pb-4">
          <nav
            aria-label="Primary navigation"
            className="flex items-center justify-between gap-4"
          >
            <a
              href="#top"
              aria-label="Nexlevr home"
              className="group flex items-center gap-2 transition"
            >
              <span
                role="img"
                aria-label="Nexlevr"
                className="block h-10 w-[54px] sm:h-11 sm:w-[60px] bg-gradient-to-r from-[#A9CDBE] via-[#d7ebe2] to-[#F2B53A] transition-all duration-300 group-hover:from-[#F2B53A] group-hover:via-[#ffe599] group-hover:to-[#F2B53A]"
                style={{
                  WebkitMaskImage: "url('/images/nexlevr-mark.png')",
                  maskImage: "url('/images/nexlevr-mark.png')",
                  WebkitMaskRepeat: "no-repeat",
                  maskRepeat: "no-repeat",
                  WebkitMaskSize: "contain",
                  maskSize: "contain",
                  WebkitMaskPosition: "center",
                  maskPosition: "center",
                  filter: "drop-shadow(0 0 10px rgba(242, 181, 58, 0.28))",
                }}
              />
            </a>

            {/* Desktop micro-tracked nav links */}
            <div className="hidden items-center gap-8 md:flex">
              <a
                href="#pillars"
                className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#A9CDBE]/75 transition hover:text-[#F2B53A]"
              >
                Pillars
              </a>
              <a
                href="#studio-preview"
                className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#A9CDBE]/75 transition hover:text-[#F2B53A]"
              >
                Studio Lab
              </a>
              <button
                type="button"
                onClick={() =>
                  handleModeChange(
                    mode === "business" ? "learner" : "business"
                  )
                }
                className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#A9CDBE]/75 transition hover:text-[#F2B53A]"
              >
                {mode === "business" ? "Learners" : "Businesses"}
              </button>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  handleModeChange("business");
                  setShowConfigurator(true);
                  document
                    .getElementById("studio-preview")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#A9CDBE]/35 bg-[#0f1930]/70 px-4 py-2 text-[11px] font-medium tracking-[0.18em] uppercase text-[#A9CDBE] transition hover:border-[#F2B53A] hover:text-[#F2B53A] hover:shadow-[0_0_24px_rgba(242,181,58,0.28)]"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                aria-label="Toggle mobile menu"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#A9CDBE]/25 text-[#A9CDBE] transition hover:border-[#F2B53A] hover:text-[#F2B53A] md:hidden"
              >
                {mobileMenuOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </button>
            </div>
          </nav>

          {mobileMenuOpen && (
            <div className="mt-3 flex flex-col gap-1.5 rounded-2xl border border-[#A9CDBE]/15 bg-[#0f1930]/95 p-3 backdrop-blur-xl md:hidden">
              <a
                href="#pillars"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2 text-xs tracking-[0.18em] uppercase text-[#A9CDBE] hover:bg-[#F2B53A]/10 hover:text-[#F2B53A]"
              >
                Practice Pillars
              </a>
              <a
                href="#studio-preview"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2 text-xs tracking-[0.18em] uppercase text-[#A9CDBE] hover:bg-[#F2B53A]/10 hover:text-[#F2B53A]"
              >
                Interactive Lab
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleModeChange(
                    mode === "business" ? "learner" : "business"
                  );
                }}
                className="rounded-xl px-3 py-2 text-left text-xs tracking-[0.18em] uppercase text-[#F2B53A] hover:bg-[#F2B53A]/10"
              >
                Switch to {mode === "business" ? "For Learners" : "For Businesses"}
              </button>
            </div>
          )}
        </header>

        {/* HERO SECTION (Reference: MENDED IN GOLD) */}
        <section
          id="top"
          className="relative mt-8 grid grid-cols-1 items-center gap-8 lg:mt-12 lg:grid-cols-12"
        >
          {/* Left Editorial Typography */}
          <div className="relative lg:col-span-6">
            {/* Subtle Kintsugi Gold Filament SVG behind headline */}
            <svg
              aria-hidden="true"
              viewBox="0 0 420 180"
              className="pointer-events-none absolute -left-4 -top-2 h-48 w-full opacity-45"
              fill="none"
            >
              <path
                d="M12 68 L98 54 L156 102 L248 64 L340 112"
                stroke="#F2B53A"
                strokeWidth="1.2"
              />
              <path
                d="M42 132 L126 112 L198 148 L296 122"
                stroke="#F2B53A"
                strokeWidth="0.9"
                opacity="0.7"
              />
              <circle cx="156" cy="102" r="2.5" fill="#F2B53A" />
              <circle cx="248" cy="64" r="2" fill="#ffe599" />
            </svg>

            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.26em] text-[#F2B53A]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F2B53A] shadow-[0_0_10px_#F2B53A]" />
                <span>Nexlevr · AI Innovation &amp; Growth Studio</span>
              </span>

              <h1 className="mt-4 font-serif text-5xl font-normal leading-[0.98] tracking-tight text-[#A9CDBE] sm:text-6xl lg:text-[74px]">
                AI SYSTEMS
                <span className="block gold-text-glow text-[#F2B53A]">
                  BUILT TO SCALE
                </span>
              </h1>

              <p className="mt-5 max-w-md text-sm leading-relaxed text-[#A9CDBE]/75 sm:text-base">
                Nexlevr partners with founders to automate operations with AI
                agents, build custom AI products, and elevate brands — while
                empowering learners through free, proof-of-work internships.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => {
                    handleModeChange("business");
                    setShowConfigurator(true);
                    document
                      .getElementById("studio-preview")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#F2B53A] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#0B1325] shadow-[0_0_28px_rgba(242,181,58,0.38)] transition hover:bg-[#ffd066] hover:shadow-[0_0_36px_rgba(242,181,58,0.55)] active:scale-[0.98]"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setPulseGold((prev) => !prev)}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#A9CDBE]/30 bg-[#0f1930]/60 px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-[#A9CDBE] transition hover:border-[#F2B53A]/70 hover:text-[#F2B53A]"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#F2B53A]" />
                  <span>{pulseGold ? "Neural Pulse On" : "Boost AI Core"}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Interactive 3D Kintsugi Sculpture */}
          <div
            className="lg:col-span-6"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
              const y = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
              setHeroTilt({ x, y });
            }}
            onMouseLeave={() => setHeroTilt({ x: 0, y: 0 })}
          >
            <div
              onClick={() => {
                setSelectedId("automate");
                startSimulation();
                document
                  .getElementById("studio-preview")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedId("automate");
                  startSimulation();
                }
              }}
              className="group relative mx-auto aspect-[16/12] w-full max-w-[540px] cursor-pointer rounded-3xl border border-[#A9CDBE]/15 bg-[#0e172d]/70 p-3 shadow-[0_25px_70px_rgba(0,0,0,0.5)] backdrop-blur-md transition-all duration-200 hover:border-[#F2B53A]/45"
              style={{
                transform: `perspective(1000px) rotateX(${heroTilt.y}deg) rotateY(${heroTilt.x}deg)`,
              }}
            >
              <KintsugiHeroSculpture pulseActive={pulseGold} />

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 rounded-full border border-[#F2B53A]/25 bg-[#0B1325]/80 px-4 py-2 backdrop-blur-md">
                <span className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#A9CDBE]">
                  <span className="h-2 w-2 rounded-full bg-[#F2B53A] animate-pulse" />
                  Nexlevr AI Engine
                </span>
                <span className="text-[11px] font-medium text-[#F2B53A] group-hover:underline">
                  Run Agent Demo →
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Reference Micro-Metadata Strip */}
        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-[#A9CDBE]/12 py-3 font-mono text-[10px] tracking-[0.24em] uppercase text-[#A9CDBE]/60 sm:text-[11px]">
          <span>AI AGENTS &amp; AUTOMATION</span>
          <span className="text-[#F2B53A]">•</span>
          <span>CUSTOM AI PRODUCTS</span>
          <span className="text-[#F2B53A]">•</span>
          <span>ELEVATE BRANDS</span>
          <span className="text-[#F2B53A]">•</span>
          <span>PROOF-OF-WORK INTERNSHIPS</span>
        </div>

        {/* PRACTICE PILLARS SECTION */}
        <section id="pillars" className="mt-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="font-serif text-2xl font-normal tracking-tight text-[#A9CDBE] sm:text-3xl">
                Practice Pillars
              </h2>

              {/* Business / Learners Pill Switcher */}
              <div
                role="tablist"
                aria-label="Nexlevr ecosystem mode"
                className="inline-flex rounded-full border border-[#A9CDBE]/20 bg-[#0f1930]/80 p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "business"}
                  onClick={() => handleModeChange("business")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                    mode === "business"
                      ? "bg-[#F2B53A] text-[#0B1325] shadow-[0_0_16px_rgba(242,181,58,0.35)]"
                      : "text-[#A9CDBE]/75 hover:text-[#A9CDBE]"
                  }`}
                >
                  <Briefcase className="h-3.5 w-3.5" />
                  <span>For Businesses</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "learner"}
                  onClick={() => handleModeChange("learner")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                    mode === "learner"
                      ? "bg-[#F2B53A] text-[#0B1325] shadow-[0_0_16px_rgba(242,181,58,0.35)]"
                      : "text-[#A9CDBE]/75 hover:text-[#A9CDBE]"
                  }`}
                >
                  <GraduationCap className="h-3.5 w-3.5" />
                  <span>For Learners</span>
                </button>
              </div>
            </div>

            {/* Circular arrow controls */}
            <div className="flex items-center gap-2 self-end sm:self-auto">
              <button
                type="button"
                aria-label="Previous pillar"
                onClick={() => stepPillar(-1)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#A9CDBE]/25 bg-[#0f1930]/80 text-[#A9CDBE] transition hover:border-[#F2B53A] hover:text-[#F2B53A]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next pillar"
                onClick={() => stepPillar(1)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#A9CDBE]/25 bg-[#0f1930]/80 text-[#A9CDBE] transition hover:border-[#F2B53A] hover:text-[#F2B53A]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {pillars.map((pillar) => (
              <SpotlightCard
                key={pillar.id}
                pillar={pillar}
                isSelected={activePillar.id === pillar.id}
                onSelect={() => {
                  setSelectedId(pillar.id);
                  setRequestSent(false);
                }}
                onConfigure={() => {
                  setShowConfigurator(true);
                  setRequestSent(false);
                  document
                    .getElementById("studio-preview")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              />
            ))}
          </div>
        </section>

        {/* INTERACTIVE KINTSUGI STUDIO LAB */}
        <section
          id="studio-preview"
          className="mt-8 rounded-2xl border border-[#A9CDBE]/20 bg-[#0f1930]/85 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-7"
        >
          <div className="flex flex-col gap-3 border-b border-[#A9CDBE]/12 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F2B53A]/35 bg-[#F2B53A]/10 text-[#F2B53A]">
                {PILLAR_ICONS[activePillar.id]}
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A9CDBE]/65">
                    Interactive Studio Lab
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${activePillar.badgeClass}`}
                  >
                    {activePillar.eyebrow}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-medium text-[#A9CDBE]">
                  {activePillar.title}
                </h3>
              </div>
            </div>

            {mode === "business" && (
              <button
                type="button"
                onClick={() => {
                  setShowConfigurator((prev) => !prev);
                  setRequestSent(false);
                }}
                className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-full border border-[#A9CDBE]/25 bg-[#0B1325]/70 px-4 py-2 text-xs font-medium tracking-wider uppercase text-[#A9CDBE] transition hover:border-[#F2B53A] hover:text-[#F2B53A]"
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span>
                  {showConfigurator ? "Hide Scope Builder" : "Open Scope Builder"}
                </span>
              </button>
            )}
          </div>

          {/* 1) AUTOMATE: Live AI Agent Workflow Runner */}
          {activePillar.id === "automate" && activePillar.simulationSteps && (
            <div className="mt-5">
              <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-[#A9CDBE]/75 sm:text-sm">
                  Simulate an autonomous Nexlevr sales &amp; ops agent handling an
                  inbound lead in real time.
                </p>
                <button
                  type="button"
                  onClick={startSimulation}
                  className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#F2B53A] px-5 py-2 text-xs font-semibold tracking-wider uppercase text-[#0B1325] shadow-[0_0_24px_rgba(242,181,58,0.35)] transition hover:bg-[#ffd066] active:scale-[0.98]"
                >
                  {simRunning ? (
                    <>
                      <RotateCcw className="h-4 w-4 animate-spin" />
                      <span>Running Trace...</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 fill-current" />
                      <span>Simulate Agent Run</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {activePillar.simulationSteps.map((step, idx) => {
                  const done = idx < simStep;
                  const active = idx === simStep && simRunning;
                  return (
                    <div
                      key={step.id}
                      className={`rounded-xl border p-4 transition-all duration-300 ${
                        done
                          ? "border-[#F2B53A]/45 bg-[#F2B53A]/[0.07]"
                          : active
                          ? "border-[#F2B53A] bg-[#F2B53A]/[0.14] shadow-[0_0_24px_rgba(242,181,58,0.2)]"
                          : "border-[#A9CDBE]/12 bg-[#0B1325]/60 opacity-55"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold text-[#F2B53A]">
                          STEP 0{idx + 1}
                        </span>
                        <span className="rounded-full bg-[#0B1325] px-2 py-0.5 font-mono text-[11px] text-[#A9CDBE]">
                          {step.latency}
                        </span>
                      </div>
                      <div className="mt-2 flex items-center gap-1.5 text-sm font-medium text-white">
                        {done && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F2B53A]" />
                        )}
                        <span>{step.label}</span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#A9CDBE]/70">
                        {step.detail}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 2) BUILD: Interactive Architecture Blueprint */}
          {activePillar.id === "build" && activePillar.architectureModules && (
            <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="flex flex-col gap-2.5 lg:col-span-5">
                {activePillar.architectureModules.map((mod) => {
                  const isCurrent = activeArchId === mod.id;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => setActiveArchId(mod.id)}
                      className={`flex items-center justify-between rounded-xl border p-3.5 text-left transition-all ${
                        isCurrent
                          ? "border-[#F2B53A]/70 bg-[#F2B53A]/10 text-white shadow-[0_0_20px_rgba(242,181,58,0.14)]"
                          : "border-[#A9CDBE]/15 bg-[#0B1325]/60 text-[#A9CDBE]/80 hover:border-[#A9CDBE]/35"
                      }`}
                    >
                      <div>
                        <div className="text-sm font-medium text-white">
                          {mod.name}
                        </div>
                        <div className="mt-0.5 font-mono text-[11px] text-[#A9CDBE]/65">
                          {mod.stack}
                        </div>
                      </div>
                      <span className="rounded-full border border-[#F2B53A]/30 bg-[#0B1325] px-2.5 py-1 font-mono text-xs text-[#F2B53A]">
                        {mod.metricValue}
                      </span>
                    </button>
                  );
                })}
              </div>

              {(() => {
                const currentMod =
                  activePillar.architectureModules.find(
                    (m) => m.id === activeArchId
                  ) ?? activePillar.architectureModules[0];
                return (
                  <div className="flex flex-col justify-between rounded-xl border border-[#A9CDBE]/20 bg-gradient-to-br from-[#13203d] via-[#0B1325] to-[#0B1325] p-5 lg:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs uppercase tracking-wider text-[#F2B53A]">
                          Production Module Spec
                        </span>
                        <span className="rounded-full border border-[#A9CDBE]/30 bg-[#A9CDBE]/10 px-3 py-0.5 font-mono text-xs text-[#A9CDBE]">
                          {currentMod.metricLabel}: {currentMod.metricValue}
                        </span>
                      </div>
                      <h4 className="mt-3 font-serif text-xl font-medium text-[#A9CDBE]">
                        {currentMod.name}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#A9CDBE]/80">
                        {currentMod.summary}
                      </p>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-2 border-t border-[#A9CDBE]/12 pt-4">
                      {currentMod.stack.split("·").map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#A9CDBE]/20 bg-[#0B1325] px-3 py-1 font-mono text-xs text-[#A9CDBE]"
                        >
                          {tech.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* 3) ELEVATE: Interactive Brand & Conversion Lab */}
          {activePillar.id === "elevate" && activePillar.brandPresets && (
            <div className="mt-5">
              <div className="mb-5 flex flex-wrap gap-2">
                {activePillar.brandPresets.map((preset) => {
                  const active = activeBrandId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setActiveBrandId(preset.id)}
                      className={`min-h-[38px] rounded-full border px-4 py-1.5 text-xs font-medium tracking-wider uppercase transition-all ${
                        active
                          ? "border-[#F2B53A] bg-[#F2B53A] text-[#0B1325]"
                          : "border-[#A9CDBE]/25 bg-[#0B1325]/60 text-[#A9CDBE] hover:border-[#F2B53A]/50"
                      }`}
                    >
                      {preset.name}
                    </button>
                  );
                })}
              </div>

              {(() => {
                const currentBrand =
                  activePillar.brandPresets.find(
                    (b) => b.id === activeBrandId
                  ) ?? activePillar.brandPresets[0];
                return (
                  <div className="grid grid-cols-1 gap-5 rounded-xl border border-[#A9CDBE]/20 bg-gradient-to-br from-[#13203d] via-[#0B1325] to-[#0B1325] p-5 sm:grid-cols-12 sm:items-center">
                    <div className="sm:col-span-8">
                      <span className="inline-block rounded-full border border-[#F2B53A]/40 bg-[#F2B53A]/10 px-3 py-0.5 text-xs font-medium text-[#F2B53A]">
                        {currentBrand.lift}
                      </span>
                      <h4 className="mt-3 font-serif text-xl font-medium text-[#A9CDBE]">
                        {currentBrand.headline}
                      </h4>
                      <p className="mt-1.5 text-sm text-[#A9CDBE]/75">
                        {currentBrand.subline}
                      </p>
                    </div>
                    <div className="sm:col-span-4">
                      <div className="mb-2 font-mono text-xs uppercase tracking-wider text-[#F2B53A]">
                        Palette Tokens
                      </div>
                      <div className="grid grid-cols-4 gap-2">
                        {currentBrand.palette.map((hex) => (
                          <div
                            key={hex}
                            className="flex flex-col items-center gap-1"
                          >
                            <div
                              className="h-10 w-full rounded-lg border border-[#A9CDBE]/25"
                              style={{ backgroundColor: hex }}
                            />
                            <span className="font-mono text-[10px] text-[#A9CDBE]/70">
                              {hex}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* 4) LEARNERS: Interactive Proof-of-Work Sprint Checklist */}
          {mode === "learner" && activePillar.learnerTasks && (
            <div className="mt-5">
              <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-[#A9CDBE]/75 sm:text-sm">
                  Toggle tasks below to simulate your self-paced proof-of-work
                  progress toward a verified Nexlevr certificate.
                </p>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-[#A9CDBE]">
                    {earnedXp} / {totalXp} XP
                  </span>
                  <span className="rounded-full bg-[#F2B53A] px-3 py-0.5 text-xs font-semibold text-[#0B1325]">
                    {progressPct}% Ready
                  </span>
                </div>
              </div>

              <div className="mb-5 h-2 w-full overflow-hidden rounded-full bg-[#0B1325]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#A9CDBE] to-[#F2B53A] transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {activePillar.learnerTasks.map((task) => {
                  const checked = !!completedTasks[task.id];
                  return (
                    <button
                      key={task.id}
                      type="button"
                      onClick={() => toggleTask(task.id)}
                      className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                        checked
                          ? "border-[#F2B53A]/60 bg-[#F2B53A]/10"
                          : "border-[#A9CDBE]/15 bg-[#0B1325]/60 hover:border-[#A9CDBE]/35"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="rounded-full border border-[#A9CDBE]/20 bg-[#0B1325] px-2.5 py-0.5 text-[11px] font-medium text-[#A9CDBE]">
                          {task.level}
                        </span>
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-md border transition ${
                            checked
                              ? "border-[#F2B53A] bg-[#F2B53A] text-[#0B1325]"
                              : "border-[#A9CDBE]/35 bg-transparent"
                          }`}
                        >
                          {checked && (
                            <Check className="h-3.5 w-3.5 stroke-[3]" />
                          )}
                        </span>
                      </div>
                      <div className="mt-3 text-sm font-medium text-white">
                        {task.title}
                      </div>
                      <div className="mt-2 font-mono text-xs text-[#F2B53A]">
                        +{task.xp} Proof-of-Work XP
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Inline Scope Configurator Drawer */}
          {showConfigurator && mode === "business" && (
            <div className="mt-6 rounded-xl border border-[#F2B53A]/30 bg-[#0B1325]/85 p-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-xs uppercase tracking-wider text-[#F2B53A]">
                    Quick Scope Configurator
                  </div>
                  <h4 className="font-serif text-lg font-medium text-[#A9CDBE]">
                    Tailor your {activePillar.eyebrow} engagement
                  </h4>
                </div>
                <button
                  type="button"
                  aria-label="Close scope configurator"
                  onClick={() => setShowConfigurator(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#A9CDBE]/25 text-[#A9CDBE] hover:border-[#F2B53A] hover:text-[#F2B53A]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-medium text-[#A9CDBE]/75">
                    Preferred Delivery Pace
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {TIMELINES.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          setSelectedTimeline(t.id);
                          setRequestSent(false);
                        }}
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                          selectedTimeline === t.id
                            ? "border-[#F2B53A] bg-[#F2B53A] text-[#0B1325]"
                            : "border-[#A9CDBE]/20 bg-[#0f1930] text-[#A9CDBE] hover:border-[#F2B53A]/50"
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-medium text-[#A9CDBE]/75">
                    Primary Team Focus
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {["Growth & Ops", "Product & Eng", "Brand & Launch"].map(
                      (focus) => (
                        <button
                          key={focus}
                          type="button"
                          onClick={() => {
                            setTeamFocus(focus);
                            setRequestSent(false);
                          }}
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                            teamFocus === focus
                              ? "border-[#F2B53A] bg-[#F2B53A] text-[#0B1325]"
                              : "border-[#A9CDBE]/20 bg-[#0f1930] text-[#A9CDBE] hover:border-[#F2B53A]/50"
                          }`}
                        >
                          {focus}
                        </button>
                      )
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-3 border-t border-[#A9CDBE]/12 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-[#A9CDBE]/75">
                  Selected:{" "}
                  <span className="font-medium text-[#F2B53A]">
                    {activePillar.eyebrow}
                  </span>{" "}
                  ·{" "}
                  <span className="font-medium text-white">
                    {TIMELINES.find((t) => t.id === selectedTimeline)?.label}
                  </span>{" "}
                  · <span className="font-medium text-white">{teamFocus}</span>
                </p>

                <button
                  type="button"
                  onClick={() => setRequestSent(true)}
                  className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-full bg-[#F2B53A] px-5 py-2 text-xs font-semibold tracking-wider uppercase text-[#0B1325] shadow-[0_0_24px_rgba(242,181,58,0.35)] transition hover:bg-[#ffd066] active:scale-[0.98]"
                >
                  {requestSent ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      <span>Scope Blueprint Ready</span>
                    </>
                  ) : (
                    <span>Generate Studio Blueprint</span>
                  )}
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
