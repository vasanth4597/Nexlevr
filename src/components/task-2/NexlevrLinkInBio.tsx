"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  Share2,
  Sparkles,
} from "lucide-react";
import {
  NEXLEVR_LINKS,
  NEXLEVR_PROFILE,
  NEXLEVR_QUICK_ACTIONS,
  type LinkCategory,
  type NexlevrBioLink,
  type PlatformKind,
} from "@/data/task-2/nexlevrLinks";
import { PlatformIcon } from "./PlatformIcons";

const CATEGORY_TABS: { id: LinkCategory; label: string }[] = [
  { id: "all", label: "All Links" },
  { id: "studio", label: "Studio" },
  { id: "community", label: "Community" },
  { id: "code", label: "Code" },
];

function FeaturedWebsiteCard({ link }: { link: NexlevrBioLink }) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [coords, setCoords] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <a
      ref={cardRef}
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative flex w-full flex-col justify-between gap-4 overflow-hidden rounded-2xl border border-[#F2B53A]/60 bg-[#0f1930]/85 p-5 shadow-[0_0_38px_-8px_rgba(242,181,58,0.28)] backdrop-blur-md transition-all duration-300 hover:border-[#F2B53A] active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B53A] sm:flex-row sm:items-center sm:p-6"
    >
      {/* Molten Gold Cursor-Tracking Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: 1,
          background: `radial-gradient(420px circle at ${
            isHovered ? `${coords.x}px ${coords.y}px` : "25% 20%"
          }, rgba(242, 181, 58, 0.16), transparent 65%)`,
        }}
      />

      {/* Luminous Gold Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, #F2B53A, transparent)",
        }}
      />

      <div className="relative z-10 flex min-w-0 items-start gap-4 sm:items-center">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#F2B53A]/45 bg-[#F2B53A]/12 text-[#F2B53A] sm:h-14 sm:w-14">
          <PlatformIcon kind={link.id} className="h-6 w-6" />
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-serif text-xl font-bold tracking-tight text-white sm:text-2xl">
              {link.title}
            </h3>
            <span className="rounded-full border border-[#F2B53A]/40 bg-[#F2B53A]/15 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#F2B53A]">
              {link.badge}
            </span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-[#A9CDBE]/80 sm:text-sm">
            {link.description}
          </p>
        </div>
      </div>

      <div className="relative z-10 flex shrink-0 items-center justify-between gap-3 border-t border-[#A9CDBE]/12 pt-3 sm:border-t-0 sm:pt-0">
        <span className="font-mono text-xs text-[#F2B53A] sm:hidden">
          {link.handle}
        </span>
        <span className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#F2B53A] px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1325] shadow-[0_0_24px_rgba(242,181,58,0.35)] transition group-hover:bg-[#ffd066]">
          <span>Visit {link.handle}</span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </a>
  );
}

function SpotlightChannelCard({ link }: { link: NexlevrBioLink }) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [coords, setCoords] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <a
      ref={cardRef}
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative flex h-full min-h-[168px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#A9CDBE]/15 bg-[#0f1930]/85 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F2B53A]/50 hover:shadow-[0_12px_32px_rgba(242,181,58,0.14)] active:scale-[0.985] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B53A]"
    >
      {/* Molten Gold Cursor-Tracking Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(320px circle at ${
            isHovered ? `${coords.x}px ${coords.y}px` : "50% 0%"
          }, rgba(242, 181, 58, 0.16), transparent 65%)`,
        }}
      />

      {/* Luminous Gold Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-70"
        style={{
          background:
            "linear-gradient(90deg, transparent, #F2B53A, transparent)",
        }}
      />

      {/* Top Row: Icon + Badge + Arrow */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#A9CDBE]/20 bg-[#080f1e] text-[#A9CDBE] transition-colors duration-300 group-hover:border-[#F2B53A]/45 group-hover:text-[#F2B53A]">
            <PlatformIcon kind={link.id} className="h-5 w-5" />
          </div>
          <span className="rounded-full border border-[#A9CDBE]/20 bg-[#0B1325]/80 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#A9CDBE]/80">
            {link.badge}
          </span>
        </div>

        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#A9CDBE]/15 bg-[#080f1e]/90 text-[#A9CDBE]/75 transition-all duration-300 group-hover:border-[#F2B53A]/55 group-hover:bg-[#F2B53A] group-hover:text-[#0B1325]">
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>

      {/* Middle: Title + Uniform Description */}
      <div className="relative z-10 mt-3.5">
        <h3 className="font-serif text-xl font-bold tracking-tight text-[#A9CDBE] transition-colors group-hover:text-white">
          {link.title}
        </h3>
        <p className="mt-1 line-clamp-2 min-h-[2.4rem] text-xs leading-relaxed text-[#A9CDBE]/75">
          {link.description}
        </p>
      </div>

      {/* Bottom: Aligned Handle */}
      <div className="relative z-10 mt-3.5 flex items-center justify-between gap-2 border-t border-[#A9CDBE]/10 pt-2.5">
        <span className="truncate font-mono text-[11px] tracking-wide text-[#F2B53A]/90">
          {link.handle}
        </span>
        <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-[#A9CDBE]/55 transition-colors group-hover:text-[#F2B53A]">
          Open →
        </span>
      </div>
    </a>
  );
}

export function NexlevrLinkInBio() {
  const [category, setCategory] = useState<LinkCategory>("all");
  const [copiedPage, setCopiedPage] = useState(false);
  const [copiedId, setCopiedId] = useState<PlatformKind | null>(null);

  const featuredWebsite = NEXLEVR_LINKS.find((item) => item.featured);
  const secondaryLinks = NEXLEVR_LINKS.filter((item) => !item.featured);
  const filteredLinks =
    category === "all"
      ? secondaryLinks
      : NEXLEVR_LINKS.filter((item) => item.category === category);

  const copyBioUrl = async () => {
    const shareUrl =
      typeof window !== "undefined"
        ? window.location.href
        : "https://www.nexlevr.app";
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedPage(true);
      setTimeout(() => setCopiedPage(false), 2000);
    } catch {
      setCopiedPage(false);
    }
  };

  const copySingleLink = async (link: NexlevrBioLink) => {
    try {
      await navigator.clipboard.writeText(link.href);
      setCopiedId(link.id);
      setTimeout(() => {
        setCopiedId((current) => (current === link.id ? null : current));
      }, 1800);
    } catch {
      setCopiedId(null);
    }
  };

  const handleShare = async () => {
    const shareUrl =
      typeof window !== "undefined"
        ? window.location.href
        : "https://www.nexlevr.app";

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: "Nexlevr — All Official Links",
          text: "Website, WhatsApp Channel, Instagram, LinkedIn, and GitHub for Nexlevr.",
          url: shareUrl,
        });
        return;
      } catch {
        // User dismissed or share unavailable; fall back to clipboard copy
      }
    }
    await copyBioUrl();
  };

  const gridColsClass =
    filteredLinks.length === 1
      ? "grid-cols-1"
      : filteredLinks.length === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0B1325] text-[#e6f0ec]">
      {/* Ambient Indigo + Gold + Celadon Glows (matching Task 1) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-[#A9CDBE]/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-24 h-[460px] w-[460px] rounded-full bg-[#F2B53A]/10 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-20 pt-5 sm:px-6 lg:px-8">
        {/* Editorial Minimalist Header (matching Task 1) */}
        <header className="relative border-b border-[#A9CDBE]/12 pb-4">
          <nav
            aria-label="Link hub navigation"
            className="flex items-center justify-between gap-4"
          >
            <a
              href="https://www.nexlevr.app"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit official Nexlevr website"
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
                Link-in-Bio Hub
              </span>
            </a>

            <div className="hidden items-center gap-7 md:flex">
              <a
                href="#official-links"
                className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#A9CDBE]/75 transition hover:text-[#F2B53A]"
              >
                Official Links
              </a>
              <a
                href="#quick-copy"
                className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#A9CDBE]/75 transition hover:text-[#F2B53A]"
              >
                Quick Copy
              </a>
              <Link
                href="/task-1"
                className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#A9CDBE]/75 transition hover:text-[#F2B53A]"
              >
                Task 1 · Studio
              </Link>
            </div>

            <button
              type="button"
              onClick={handleShare}
              aria-label="Share Nexlevr link-in-bio page"
              className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[#A9CDBE]/35 bg-[#0f1930]/75 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#A9CDBE] transition hover:border-[#F2B53A] hover:text-[#F2B53A] hover:shadow-[0_0_24px_rgba(242,181,58,0.28)]"
            >
              {copiedPage ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#F2B53A]" />
                  <span className="text-[#F2B53A]">Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" />
                  <span>Share Hub</span>
                </>
              )}
            </button>
          </nav>
        </header>

        {/* BALANCED 50/50 HERO SECTION (Matching Task 1 proportions) */}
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
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-[#F2B53A]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F2B53A] shadow-[0_0_10px_#F2B53A]" />
                <span>{NEXLEVR_PROFILE.eyebrow}</span>
              </span>

              <h1 className="mt-3 font-serif text-5xl font-bold leading-[0.98] tracking-tight text-[#A9CDBE] sm:text-6xl lg:text-[68px]">
                NEXLEVR
                <span className="block gold-text-glow text-[#F2B53A]">
                  LINK IN BIO
                </span>
              </h1>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#A9CDBE]/80 sm:text-base">
                {NEXLEVR_PROFILE.tagline}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="https://www.nexlevr.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F2B53A] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1325] shadow-[0_0_28px_rgba(242,181,58,0.38)] transition hover:bg-[#ffd066] hover:shadow-[0_0_36px_rgba(242,181,58,0.55)] active:scale-[0.98]"
                >
                  <span>Visit nexlevr.app</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={copyBioUrl}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#A9CDBE]/30 bg-[#0f1930]/60 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#A9CDBE] transition hover:border-[#F2B53A]/70 hover:text-[#F2B53A]"
                >
                  {copiedPage ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-[#F2B53A]" />
                      <span className="text-[#F2B53A]">Hub URL Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#F2B53A]" />
                      <span>Copy Bio URL</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Balanced Studio Identity Card */}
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

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#F2B53A]/40 bg-gradient-to-br from-[#13203d] via-[#0B1325] to-[#080f1e] shadow-[0_0_28px_rgba(242,181,58,0.2)]">
                    <span
                      role="img"
                      aria-label="Nexlevr emblem"
                      className="block h-8 w-11 bg-gradient-to-r from-[#A9CDBE] via-[#d7ebe2] to-[#F2B53A]"
                      style={{
                        WebkitMaskImage: "url('/images/nexlevr-mark.png')",
                        maskImage: "url('/images/nexlevr-mark.png')",
                        WebkitMaskRepeat: "no-repeat",
                        maskRepeat: "no-repeat",
                        WebkitMaskSize: "contain",
                        maskSize: "contain",
                        WebkitMaskPosition: "center",
                        maskPosition: "center",
                      }}
                    />
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-serif text-2xl font-bold text-white">
                        @nexlevr
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#F2B53A]/35 bg-[#F2B53A]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#F2B53A]">
                        <Sparkles className="h-3 w-3" />
                        <span>Verified</span>
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-xs text-[#A9CDBE]/70">
                      {NEXLEVR_PROFILE.founder} · {NEXLEVR_PROFILE.location}
                    </p>
                  </div>
                </div>

                <Link
                  href="/task-1"
                  className="inline-flex min-h-[38px] items-center justify-center gap-1.5 self-start rounded-full border border-[#A9CDBE]/25 bg-[#0B1325]/80 px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#A9CDBE] transition hover:border-[#F2B53A] hover:text-[#F2B53A] sm:self-center"
                >
                  <span>Task 1</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 border-t border-[#A9CDBE]/12 pt-5 sm:grid-cols-2">
                {NEXLEVR_QUICK_ACTIONS.map((action) => (
                  <a
                    key={action.id}
                    href={action.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#A9CDBE]/25 bg-[#0B1325]/85 px-4 py-2.5 text-xs font-semibold tracking-wide text-[#A9CDBE] transition hover:border-[#F2B53A] hover:text-[#F2B53A] active:scale-[0.98]"
                  >
                    {action.kind === "whatsapp-direct" ? (
                      <MessageCircle className="h-4 w-4 text-[#F2B53A]" />
                    ) : (
                      <Calendar className="h-4 w-4 text-[#F2B53A]" />
                    )}
                    <span>{action.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FULL-WIDTH MICRO-METADATA STRIP (Matching Task 1) */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-y border-[#A9CDBE]/12 py-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#A9CDBE]/60 sm:text-[11px]">
          <span>WEBSITE</span>
          <span className="text-[#F2B53A]">•</span>
          <span>WHATSAPP CHANNEL</span>
          <span className="text-[#F2B53A]">•</span>
          <span>INSTAGRAM</span>
          <span className="text-[#F2B53A]">•</span>
          <span>LINKEDIN</span>
          <span className="text-[#F2B53A]">•</span>
          <span>GITHUB</span>
        </div>

        {/* OFFICIAL LINKS SECTION (Symmetric Desktop & Mobile Responsive) */}
        <section
          id="official-links"
          aria-label="Official Nexlevr links"
          className="mt-10"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#F2B53A]">
                05 Verified Destinations
              </span>
              <h2 className="font-serif text-2xl font-bold tracking-tight text-[#A9CDBE] sm:text-3xl">
                Connect With Nexlevr
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter Nexlevr links"
              className="flex items-center gap-1 rounded-full border border-[#A9CDBE]/20 bg-[#0f1930]/85 p-1 backdrop-blur-md"
            >
              {CATEGORY_TABS.map((tab) => {
                const active = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-[36px] flex-1 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-wide transition sm:flex-none sm:text-xs ${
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
          </div>

          {/* Primary Featured Website Banner when showing All */}
          {category === "all" && featuredWebsite && (
            <div className="mt-5">
              <FeaturedWebsiteCard link={featuredWebsite} />
            </div>
          )}

          {/* Symmetric 4-Across Row on Windows Desktop / 2x2 Tablet / 1-Col Mobile */}
          <div className={`mt-5 grid gap-4 ${gridColsClass}`}>
            {filteredLinks.map((link) => (
              <SpotlightChannelCard key={link.id} link={link} />
            ))}
          </div>
        </section>

        {/* SYMMETRIC 5-COLUMN QUICK COPY DIRECTORY (Matching Task 1 Studio Lab) */}
        <section
          id="quick-copy"
          className="mt-8 rounded-2xl border border-[#A9CDBE]/20 bg-[#0f1930]/85 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#A9CDBE]/12 pb-3.5">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F2B53A]">
                Quick Copy Directory
              </span>
              <h3 className="font-serif text-xl font-bold text-[#A9CDBE]">
                Copy any official Nexlevr URL in one click
              </h3>
            </div>
            <span className="rounded-full border border-[#A9CDBE]/20 bg-[#0B1325] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#A9CDBE]/75">
              Windows &amp; Mobile Ready
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap lg:grid lg:grid-cols-5">
            {NEXLEVR_LINKS.map((link) => {
              const isCopied = copiedId === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => copySingleLink(link)}
                  className={`flex min-h-[52px] flex-1 items-center justify-between gap-2.5 rounded-xl border px-3.5 py-2.5 text-left transition sm:min-w-[180px] lg:min-w-0 ${
                    isCopied
                      ? "border-[#F2B53A]/70 bg-[#F2B53A]/12 text-[#F2B53A]"
                      : "border-[#A9CDBE]/15 bg-[#0B1325]/75 text-[#A9CDBE] hover:border-[#F2B53A]/45"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <PlatformIcon
                      kind={link.id}
                      className="h-4 w-4 shrink-0 text-[#F2B53A]"
                    />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold text-white">
                        {link.title}
                      </div>
                      <div className="truncate font-mono text-[10px] text-[#A9CDBE]/65">
                        {link.handle}
                      </div>
                    </div>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#A9CDBE]/20 bg-[#0f1930] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#F2B53A]">
                    {isCopied ? (
                      <Check className="h-3 w-3" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
