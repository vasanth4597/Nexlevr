"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  LayoutGrid,
  Sparkles,
  Table2,
  Terminal,
  Wrench,
} from "lucide-react";
import {
  PROMPT_LOG_META,
  PROMPT_LOG_RECORDS,
  type PromptLogRecord,
  type PromptStageCategory,
} from "@/data/task-3/promptLog";

const STAGE_FILTERS: { id: PromptStageCategory; label: string }[] = [
  { id: "all", label: "All (6)" },
  { id: "analysis", label: "Analysis" },
  { id: "design", label: "UI & Design" },
  { id: "engineering", label: "Build & QA" },
];

type ViewMode = "table" | "cards";

function PromptSpotlightCard({
  record,
  copiedId,
  onCopy,
}: {
  record: PromptLogRecord;
  copiedId: string | null;
  onCopy: (record: PromptLogRecord) => void;
}) {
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

  const isCopied = copiedId === record.id;

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#A9CDBE]/15 bg-[#0f1930]/85 p-5 backdrop-blur-md transition-all duration-300 hover:border-[#F2B53A]/50 hover:shadow-[0_12px_32px_rgba(242,181,58,0.14)]"
    >
      {/* Molten Gold Cursor-Tracking Glow (matching Task 1 SpotlightCard) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(360px circle at ${
            isHovered ? `${coords.x}px ${coords.y}px` : "50% 0%"
          }, rgba(242, 181, 58, 0.14), transparent 65%)`,
        }}
      />

      {/* Luminous Gold Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-75"
        style={{
          background:
            "linear-gradient(90deg, transparent, #F2B53A, transparent)",
        }}
      />

      <div className="relative z-10 flex flex-col gap-3.5">
        {/* Top Row: Stage Badge + Copy Prompt Button */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="rounded-full border border-[#F2B53A]/40 bg-[#F2B53A]/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#F2B53A]">
              /{record.number}
            </span>
            <h3 className="truncate font-serif text-lg font-bold text-[#A9CDBE] transition-colors group-hover:text-white">
              {record.stage}
            </h3>
          </div>

          <button
            type="button"
            onClick={() => onCopy(record)}
            className="inline-flex min-h-[30px] shrink-0 items-center gap-1 rounded-full border border-[#A9CDBE]/20 bg-[#0B1325]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F2B53A] transition hover:border-[#F2B53A]"
          >
            {isCopied ? (
              <>
                <Check className="h-3 w-3" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* 1. Prompt Given */}
        <div className="rounded-xl border border-[#A9CDBE]/12 bg-[#0B1325]/70 p-3">
          <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#A9CDBE]/75">
            <Terminal className="h-3 w-3 text-[#A9CDBE]" />
            <span>1. Prompt Given</span>
          </div>
          <p className="text-xs italic leading-relaxed text-[#e6f0ec]/90">
            &ldquo;{record.promptGiven}&rdquo;
          </p>
        </div>

        {/* 2. AI Mistake */}
        <div className="rounded-xl border border-rose-400/20 bg-rose-950/20 p-3">
          <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-rose-300">
            <AlertTriangle className="h-3 w-3" />
            <span>2. AI Mistake</span>
          </div>
          <p className="text-xs leading-relaxed text-rose-100/85">
            {record.aiMistake}
          </p>
        </div>

        {/* 3. My Fix */}
        <div className="rounded-xl border border-[#F2B53A]/30 bg-[#F2B53A]/[0.06] p-3">
          <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#F2B53A]">
            <Wrench className="h-3 w-3" />
            <span>3. My Fix</span>
          </div>
          <p className="text-xs font-semibold text-white">
            &ldquo;{record.myFixQuote}&rdquo;
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#A9CDBE]/85">
            {record.myFixDetail}
          </p>
        </div>
      </div>
    </article>
  );
}

export function NexlevrPromptLog() {
  const [filter, setFilter] = useState<PromptStageCategory>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("table");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visibleRecords =
    filter === "all"
      ? PROMPT_LOG_RECORDS
      : PROMPT_LOG_RECORDS.filter((r) => r.category === filter);

  const handleCopyPrompt = async (record: PromptLogRecord) => {
    const payload = `[${record.number} · ${record.stage}]\nPrompt Given: "${record.promptGiven}"\nAI Mistake: ${record.aiMistake}\nMy Fix: "${record.myFixQuote}" — ${record.myFixDetail}`;
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedId(record.id);
      setTimeout(() => {
        setCopiedId((current) => (current === record.id ? null : current));
      }, 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0B1325] text-[#e6f0ec]">
      {/* Ambient Indigo + Gold + Celadon Glows (matching Task 1 & Task 2) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-[#A9CDBE]/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-24 h-[460px] w-[460px] rounded-full bg-[#F2B53A]/10 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-20 pt-5 sm:px-6 lg:px-8">
        {/* Editorial Minimalist Header (matching Task 1 & Task 2) */}
        <header className="relative border-b border-[#A9CDBE]/12 pb-4">
          <nav
            aria-label="Prompt log navigation"
            className="flex items-center justify-between gap-4"
          >
            <Link
              href="/task-1"
              aria-label="Nexlevr studio showcase"
              className="group flex items-center gap-3 transition"
            >
              <span
                role="img"
                aria-label="Nexlevr"
                className="block h-10 w-[54px] bg-gradient-to-r from-[#A9CDBE] via-[#d7ebe2] to-[#F2B53A] transition-all duration-300 group-hover:from-[#F2B53A] group-hover:via-[#ffe599] group-hover:to-[#F2B53A] sm:h-11 sm:w-[60px]"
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
              <span className="hidden font-mono text-[11px] uppercase tracking-[0.22em] text-[#A9CDBE]/70 sm:inline">
                Quest 3 · Prompt Log
              </span>
            </Link>

            <div className="hidden items-center gap-7 md:flex">
              <a
                href="#prompt-records"
                className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#A9CDBE]/75 transition hover:text-[#F2B53A]"
              >
                6 Records
              </a>
              <a
                href="#conclusion"
                className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#A9CDBE]/75 transition hover:text-[#F2B53A]"
              >
                Conclusion
              </a>
              <Link
                href="/task-2"
                className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#A9CDBE]/75 transition hover:text-[#F2B53A]"
              >
                Task 2 · Link-in-Bio
              </Link>
            </div>

            <a
              href={PROMPT_LOG_META.pdfPath}
              download={PROMPT_LOG_META.pdfFilename}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[#F2B53A]/45 bg-[#F2B53A]/12 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F2B53A] transition hover:bg-[#F2B53A] hover:text-[#0B1325] hover:shadow-[0_0_24px_rgba(242,181,58,0.3)]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download PDF</span>
            </a>
          </nav>
        </header>

        {/* BALANCED 50/50 HERO SECTION (Matching Task 1 & Task 2) */}
        <section className="relative mt-8 grid grid-cols-1 items-center gap-8 lg:mt-10 lg:grid-cols-12">
          {/* Left Editorial Typography */}
          <div className="relative lg:col-span-6">
            <svg
              aria-hidden="true"
              viewBox="0 0 420 180"
              className="pointer-events-none absolute -left-4 -top-2 h-48 w-full opacity-40"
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
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#F2B53A]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F2B53A] shadow-[0_0_10px_#F2B53A]" />
                  <span>{PROMPT_LOG_META.questLabel}</span>
                </span>
                <span className="rounded-full border border-[#A9CDBE]/25 bg-[#0f1930] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#A9CDBE]">
                  {PROMPT_LOG_META.xpBadge}
                </span>
              </div>

              <h1 className="mt-3 font-serif text-5xl font-bold leading-[0.98] tracking-tight text-[#A9CDBE] sm:text-6xl lg:text-[62px]">
                AI PROMPT
                <span className="block gold-text-glow text-[#F2B53A]">
                  LOG · NEXLEVR
                </span>
              </h1>

              <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#A9CDBE]/80 sm:text-base">
                {PROMPT_LOG_META.projectContext}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={PROMPT_LOG_META.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F2B53A] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1325] shadow-[0_0_28px_rgba(242,181,58,0.38)] transition hover:bg-[#ffd066] hover:shadow-[0_0_36px_rgba(242,181,58,0.55)] active:scale-[0.98]"
                >
                  <FileText className="h-4 w-4" />
                  <span>Open A4 PDF</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <a
                  href={PROMPT_LOG_META.pdfPath}
                  download={PROMPT_LOG_META.pdfFilename}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#A9CDBE]/30 bg-[#0f1930]/60 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#A9CDBE] transition hover:border-[#F2B53A]/70 hover:text-[#F2B53A]"
                >
                  <Download className="h-4 w-4 text-[#F2B53A]" />
                  <span>Save PDF Copy</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Balanced Quest Proof & Verification Card */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#A9CDBE]/20 bg-[#0e172d]/85 p-5 shadow-[0_24px_70px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, #F2B53A, transparent)",
                }}
              />

              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#A9CDBE]/12 pb-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#F2B53A]/40 bg-[#F2B53A]/12 text-[#F2B53A]">
                    <FileText className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F2B53A]">
                      Win Condition Verified
                    </div>
                    <h2 className="font-serif text-xl font-bold text-white">
                      {PROMPT_LOG_META.winCondition}
                    </h2>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2B53A]/40 bg-[#F2B53A]/15 px-3 py-1 font-mono text-[11px] font-semibold text-[#F2B53A]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>6 / 6 Logged</span>
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-[#A9CDBE]/15 bg-[#0B1325]/80 p-3">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#A9CDBE]/60">
                    Document
                  </div>
                  <div className="mt-1 font-serif text-lg font-bold text-white">
                    1 Page · A4
                  </div>
                </div>

                <div className="rounded-xl border border-[#A9CDBE]/15 bg-[#0B1325]/80 p-3">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#A9CDBE]/60">
                    Records
                  </div>
                  <div className="mt-1 font-serif text-lg font-bold text-[#F2B53A]">
                    6 Prompts &amp; Fixes
                  </div>
                </div>

                <div className="col-span-2 rounded-xl border border-[#A9CDBE]/15 bg-[#0B1325]/80 p-3 sm:col-span-1">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#A9CDBE]/60">
                    Git Commit
                  </div>
                  <div className="mt-1 font-mono text-sm font-bold text-[#A9CDBE]">
                    {PROMPT_LOG_META.commitHash}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#A9CDBE]/12 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {PROMPT_LOG_META.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#A9CDBE]/20 bg-[#0B1325] px-2.5 py-0.5 font-mono text-[10px] text-[#A9CDBE]/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={PROMPT_LOG_META.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-[#F2B53A] transition hover:text-[#ffe599]"
                >
                  <span>GitHub Repo</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FULL-WIDTH MICRO-METADATA STRIP (Matching Task 1 & Task 2) */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-y border-[#A9CDBE]/12 py-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#A9CDBE]/60 sm:text-[11px]">
          <span>PROMPT GIVEN</span>
          <span className="text-[#F2B53A]">•</span>
          <span>AI MISTAKE</span>
          <span className="text-[#F2B53A]">•</span>
          <span>MY FIX</span>
          <span className="text-[#F2B53A]">•</span>
          <span>1-PAGE A4 PDF</span>
          <span className="text-[#F2B53A]">•</span>
          <span>VERIFIED BUILD</span>
        </div>

        {/* PROMPT LOG RECORDS SECTION */}
        <section id="prompt-records" className="mt-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#F2B53A]">
                06 Iterative Prompt-and-Fix Records
              </span>
              <h2 className="font-serif text-2xl font-bold tracking-tight text-[#A9CDBE] sm:text-3xl">
                Development Prompt Log
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Stage Filter Pills */}
              <div
                role="tablist"
                aria-label="Filter prompt records by stage"
                className="flex items-center gap-1 rounded-full border border-[#A9CDBE]/20 bg-[#0f1930]/85 p-1 backdrop-blur-md"
              >
                {STAGE_FILTERS.map((tab) => {
                  const active = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFilter(tab.id)}
                      className={`min-h-[34px] whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide transition ${
                        active
                          ? "bg-[#F2B53A] text-[#0B1325] shadow-[0_0_16px_rgba(242,181,58,0.35)]"
                          : "text-[#A9CDBE]/75 hover:text-[#A9CDBE]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Desktop Table vs Cards Switcher */}
              <div className="hidden items-center gap-1 rounded-full border border-[#A9CDBE]/20 bg-[#0f1930]/85 p-1 md:inline-flex">
                <button
                  type="button"
                  onClick={() => setViewMode("table")}
                  className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                    viewMode === "table"
                      ? "bg-[#A9CDBE] text-[#0B1325]"
                      : "text-[#A9CDBE]/75 hover:text-[#A9CDBE]"
                  }`}
                >
                  <Table2 className="h-3.5 w-3.5" />
                  <span>Table</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("cards")}
                  className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                    viewMode === "cards"
                      ? "bg-[#A9CDBE] text-[#0B1325]"
                      : "text-[#A9CDBE]/75 hover:text-[#A9CDBE]"
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  <span>Cards</span>
                </button>
              </div>
            </div>
          </div>

          {/* 3-Column Table View (Desktop/Tablet default when viewMode === "table") */}
          {viewMode === "table" && (
            <div className="mt-5 hidden overflow-hidden rounded-2xl border border-[#A9CDBE]/20 bg-[#0f1930]/85 shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl md:block">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[#A9CDBE]/15 bg-[#080f1e]/95">
                      <th className="w-[34%] px-5 py-4 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A9CDBE]">
                        1. Prompt Given
                      </th>
                      <th className="w-[33%] px-5 py-4 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-rose-300">
                        2. AI Mistake
                      </th>
                      <th className="w-[33%] px-5 py-4 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F2B53A]">
                        3. My Fix
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#A9CDBE]/12">
                    {visibleRecords.map((record) => {
                      const isCopied = copiedId === record.id;
                      return (
                        <tr
                          key={record.id}
                          className="align-top transition-colors hover:bg-[#13203d]/55"
                        >
                          <td className="px-5 py-4">
                            <div className="mb-2 flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2B53A]/35 bg-[#F2B53A]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#F2B53A]">
                                <span>{record.number}.</span>
                                <span>{record.stage}</span>
                              </span>

                              <button
                                type="button"
                                onClick={() => handleCopyPrompt(record)}
                                aria-label={`Copy record ${record.number}`}
                                className="inline-flex items-center gap-1 rounded-full border border-[#A9CDBE]/15 bg-[#0B1325]/80 px-2 py-0.5 font-mono text-[10px] text-[#A9CDBE]/75 transition hover:border-[#F2B53A] hover:text-[#F2B53A]"
                              >
                                {isCopied ? (
                                  <>
                                    <Check className="h-3 w-3 text-[#F2B53A]" />
                                    <span className="text-[#F2B53A]">
                                      Copied
                                    </span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3 w-3" />
                                    <span>Copy</span>
                                  </>
                                )}
                              </button>
                            </div>
                            <p className="text-xs italic leading-relaxed text-[#e6f0ec]/90 sm:text-[13px]">
                              &ldquo;{record.promptGiven}&rdquo;
                            </p>
                          </td>

                          <td className="px-5 py-4">
                            <p className="text-xs leading-relaxed text-rose-100/85 sm:text-[13px]">
                              {record.aiMistake}
                            </p>
                          </td>

                          <td className="px-5 py-4">
                            <p className="text-xs font-semibold leading-snug text-white sm:text-[13px]">
                              &ldquo;{record.myFixQuote}&rdquo;
                            </p>
                            <p className="mt-1.5 text-xs leading-relaxed text-[#A9CDBE]/85 sm:text-[13px]">
                              {record.myFixDetail}
                            </p>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Responsive Cards View (Always shown on Mobile < md, optional on Desktop) */}
          <div
            className={`mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 ${
              viewMode === "table" ? "md:hidden" : ""
            }`}
          >
            {visibleRecords.map((record) => (
              <PromptSpotlightCard
                key={record.id}
                record={record}
                copiedId={copiedId}
                onCopy={handleCopyPrompt}
              />
            ))}
          </div>
        </section>

        {/* CONCLUSION & QUEST ARCHIVE FOOTER CARD */}
        <section
          id="conclusion"
          className="mt-8 rounded-2xl border border-[#F2B53A]/35 bg-[#0f1930]/85 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-6"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#F2B53A]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Conclusion · Beginner Track Complete</span>
              </div>
              <h3 className="mt-1.5 font-serif text-2xl font-bold text-[#A9CDBE]">
                Iterative Prompting &amp; Engineering Summary
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#A9CDBE]/85 sm:text-sm">
                {PROMPT_LOG_META.conclusion}
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-2 sm:items-end">
              <a
                href={PROMPT_LOG_META.pdfPath}
                download={PROMPT_LOG_META.pdfFilename}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#F2B53A] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#0B1325] shadow-[0_0_24px_rgba(242,181,58,0.35)] transition hover:bg-[#ffd066]"
              >
                <Download className="h-4 w-4" />
                <span>Download A4 PDF</span>
              </a>

              <div className="flex items-center gap-3 pt-1 font-mono text-[11px] uppercase tracking-wider">
                <Link
                  href="/task-1"
                  className="inline-flex items-center gap-1 text-[#A9CDBE]/75 transition hover:text-[#F2B53A]"
                >
                  <span>Task 1</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
                <span className="text-[#A9CDBE]/30">·</span>
                <Link
                  href="/task-2"
                  className="inline-flex items-center gap-1 text-[#A9CDBE]/75 transition hover:text-[#F2B53A]"
                >
                  <span>Task 2</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
