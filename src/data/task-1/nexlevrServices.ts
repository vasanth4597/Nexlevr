export type AudienceMode = "business" | "learner";

export type PillarId =
  | "automate"
  | "build"
  | "elevate"
  | "ai-product"
  | "ai-engineering"
  | "brand-growth";

export interface SimulationStep {
  id: string;
  label: string;
  detail: string;
  latency: string;
}

export interface ArchitectureModule {
  id: string;
  name: string;
  stack: string;
  metricLabel: string;
  metricValue: string;
  summary: string;
}

export interface BrandPreset {
  id: string;
  name: string;
  lift: string;
  palette: string[];
  headline: string;
  subline: string;
}

export interface LearnerTask {
  id: string;
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  xp: number;
}

export interface ServicePillar {
  id: PillarId;
  index: string;
  eyebrow: string;
  title: string;
  tagline: string;
  description: string;
  accentHex: string;
  accentGlow: string;
  badgeClass: string;
  ringClass: string;
  imageSrc: string;
  imageAlt: string;
  deliverables: string[];
  statValue: string;
  statLabel: string;
  ctaLabel: string;
  simulationSteps?: SimulationStep[];
  architectureModules?: ArchitectureModule[];
  brandPresets?: BrandPreset[];
  learnerTasks?: LearnerTask[];
}

export const BUSINESS_PILLARS: ServicePillar[] = [
  {
    id: "automate",
    index: "01",
    eyebrow: "Automate",
    title: "AI Agents & Workflow Automation",
    tagline: "24/7 autonomous operations that never drop a lead.",
    description:
      "We design custom AI agents for sales, support, and internal ops — connecting your CRM, inbox, and tools to eliminate repetitive manual work.",
    accentHex: "#F2B53A",
    accentGlow: "rgba(242, 181, 58, 0.16)",
    badgeClass: "border border-[#F2B53A]/35 bg-[#F2B53A]/10 text-[#F2B53A]",
    ringClass: "border-[#F2B53A]/70 shadow-[0_0_38px_-6px_rgba(242,181,58,0.28)]",
    imageSrc: "/images/pillar-automate-3d.jpg",
    imageAlt: "3D frosted glass AI agent and workflow automation cubes",
    deliverables: [
      "Autonomous Sales & Support Agents",
      "Internal AI Copilots & Knowledge Sync",
      "Multi-step CRM & Webhook Orchestration",
    ],
    statValue: "18.4 hrs",
    statLabel: "avg. weekly ops saved",
    ctaLabel: "Configure Agent Sprint",
    simulationSteps: [
      {
        id: "capture",
        label: "Inbound Signal Captured",
        detail: "Lead inquiry parsed from web form & enriched via CRM context.",
        latency: "140ms",
      },
      {
        id: "reason",
        label: "Intent & Fit Scored",
        detail: "Agent classifies urgency (High) and selects tailored case study.",
        latency: "380ms",
      },
      {
        id: "draft",
        label: "Personalized Reply Sent",
        detail: "Context-aware response dispatched with calendar availability.",
        latency: "290ms",
      },
      {
        id: "sync",
        label: "Pipeline & Slack Updated",
        detail: "Deal stage moved to Qualified and owner notified in #revenue.",
        latency: "95ms",
      },
    ],
  },
  {
    id: "build",
    index: "02",
    eyebrow: "Build",
    title: "Custom AI Products & Platforms",
    tagline: "Proprietary software engineered around your unique data.",
    description:
      "From intelligent dashboards to AI-native SaaS platforms, we architect and ship production-ready products built to scale with your business.",
    accentHex: "#A9CDBE",
    accentGlow: "rgba(169, 205, 190, 0.16)",
    badgeClass: "border border-[#A9CDBE]/35 bg-[#A9CDBE]/10 text-[#A9CDBE]",
    ringClass: "border-[#F2B53A]/70 shadow-[0_0_38px_-6px_rgba(242,181,58,0.28)]",
    imageSrc: "/images/pillar-build-3d.jpg",
    imageAlt: "3D frosted glass modular AI software stack",
    deliverables: [
      "AI-Native Web Apps & SaaS MVPs",
      "Private RAG & Vector Knowledge Systems",
      "Real-Time Decision & Analytics Dashboards",
    ],
    statValue: "4–6 wks",
    statLabel: "concept to production",
    ctaLabel: "Scope Custom Build",
    architectureModules: [
      {
        id: "copilot",
        name: "Copilot Interface",
        stack: "Next.js 16 · Streaming UI · Edge",
        metricLabel: "First Token",
        metricValue: "210ms",
        summary:
          "Streaming conversational workspace with inline citations, tool-call previews, and role-based access.",
      },
      {
        id: "rag",
        name: "Hybrid RAG Engine",
        stack: "Semantic + BM25 · Reranker",
        metricLabel: "Grounded Accuracy",
        metricValue: "97.8%",
        summary:
          "Private document ingestion pipeline with chunk provenance and zero-leakage tenant isolation.",
      },
      {
        id: "analytics",
        name: "Telemetry & Eval",
        stack: "Trace Logs · Cost Guardrails",
        metricLabel: "Uptime SLA",
        metricValue: "99.95%",
        summary:
          "Live token cost tracking, automated regression evals, and fallback model routing.",
      },
    ],
  },
  {
    id: "elevate",
    index: "03",
    eyebrow: "Elevate",
    title: "AI-Powered Brands & Digital Experiences",
    tagline: "Turn attention into trust, velocity, and revenue.",
    description:
      "We fuse creative strategy with AI-accelerated visual production to craft unforgettable brand identities, high-converting sites, and launch films.",
    accentHex: "#F2B53A",
    accentGlow: "rgba(242, 181, 58, 0.18)",
    badgeClass: "border border-[#F2B53A]/35 bg-[#F2B53A]/10 text-[#F2B53A]",
    ringClass: "border-[#F2B53A]/70 shadow-[0_0_38px_-6px_rgba(242,181,58,0.28)]",
    imageSrc: "/images/pillar-elevate-3d.jpg",
    imageAlt: "3D frosted glass smartphone and holographic brand UI",
    deliverables: [
      "Category-Defining Brand Identity",
      "High-Converting Web & Interactive UI",
      "AI-Directed Launch Films & Campaigns",
    ],
    statValue: "+2.6x",
    statLabel: "avg. conversion lift",
    ctaLabel: "Plan Brand Launch",
    brandPresets: [
      {
        id: "identity",
        name: "Identity System",
        lift: "+140% Brand Recall",
        palette: ["#06070A", "#34D399", "#A7F3D0", "#F4F4F6"],
        headline: "Precision visual language built for AI-first founders.",
        subline: "Modular typography, motion rules, and dark/light design tokens.",
      },
      {
        id: "web",
        name: "Conversion Web",
        lift: "+2.6x Demo Bookings",
        palette: ["#090D16", "#6366F1", "#22D3EE", "#E2E8F0"],
        headline: "Interactive storytelling that proves value in 5 seconds.",
        subline: "Sub-second page loads, live product sandboxes, and clear CTAs.",
      },
      {
        id: "film",
        name: "Launch Film",
        lift: "3.4x Share Velocity",
        palette: ["#0B0710", "#F43F5E", "#FB923C", "#FAFAFA"],
        headline: "Cinema-grade product reveal engineered for social feeds.",
        subline: "Scripted narrative, 3D UI motion, and multi-aspect cutdowns.",
      },
    ],
  },
];

export const LEARNER_PILLARS: ServicePillar[] = [
  {
    id: "ai-product",
    index: "01",
    eyebrow: "Track 01",
    title: "AI Product & Strategy",
    tagline: "Ship real AI specs instead of memorizing slide decks.",
    description:
      "Master opportunity framing, prompt & eval design, and go-to-market execution through self-paced, proof-of-work sprints.",
    accentHex: "#F2B53A",
    accentGlow: "rgba(242, 181, 58, 0.16)",
    badgeClass: "border border-[#F2B53A]/35 bg-[#F2B53A]/10 text-[#F2B53A]",
    ringClass: "border-[#F2B53A]/70 shadow-[0_0_38px_-6px_rgba(242,181,58,0.28)]",
    imageSrc: "/images/pillar-automate-3d.jpg",
    imageAlt: "3D frosted glass AI product strategy nodes",
    deliverables: [
      "100% Free Curated Learning Resources",
      "Real-World Product Briefs & Evals",
      "Verified Proof-of-Work Certificate",
    ],
    statValue: "100% Free",
    statLabel: "remote & self-paced",
    ctaLabel: "Preview Sprint Path",
    learnerTasks: [
      { id: "p1", title: "Audit a manual workflow & write an AI PRD", level: "Beginner", xp: 150 },
      { id: "p2", title: "Design a 20-case prompt evaluation rubric", level: "Intermediate", xp: 250 },
      { id: "p3", title: "Publish a live interactive prototype & teardown", level: "Advanced", xp: 400 },
    ],
  },
  {
    id: "ai-engineering",
    index: "02",
    eyebrow: "Track 02",
    title: "Full-Stack AI Engineering",
    tagline: "Build agents, RAG pipelines, and modern web apps in public.",
    description:
      "Go from API basics to shipping production Next.js + AI workflows, building a verifiable GitHub portfolio along the way.",
    accentHex: "#A9CDBE",
    accentGlow: "rgba(169, 205, 190, 0.16)",
    badgeClass: "border border-[#A9CDBE]/35 bg-[#A9CDBE]/10 text-[#A9CDBE]",
    ringClass: "border-[#F2B53A]/70 shadow-[0_0_38px_-6px_rgba(242,181,58,0.28)]",
    imageSrc: "/images/pillar-build-3d.jpg",
    imageAlt: "3D frosted glass full-stack AI engineering layers",
    deliverables: [
      "Hands-On Agent & RAG Builds",
      "Next.js + Tailwind Production Patterns",
      "Public Portfolio & Peer Showcase",
    ],
    statValue: "3 Tiers",
    statLabel: "beginner to advanced",
    ctaLabel: "Preview Sprint Path",
    learnerTasks: [
      { id: "e1", title: "Build a streaming AI chat UI in Next.js", level: "Beginner", xp: 150 },
      { id: "e2", title: "Implement tool-calling agent with structured JSON", level: "Intermediate", xp: 300 },
      { id: "e3", title: "Deploy a full-stack RAG app with eval logging", level: "Advanced", xp: 450 },
    ],
  },
  {
    id: "brand-growth",
    index: "03",
    eyebrow: "Track 03",
    title: "Brand, Design & Growth",
    tagline: "Craft high-converting digital experiences powered by AI.",
    description:
      "Learn modern UI systems, AI-assisted visual storytelling, and growth funnels by shipping real campaign assets.",
    accentHex: "#F2B53A",
    accentGlow: "rgba(242, 181, 58, 0.18)",
    badgeClass: "border border-[#F2B53A]/35 bg-[#F2B53A]/10 text-[#F2B53A]",
    ringClass: "border-[#F2B53A]/70 shadow-[0_0_38px_-6px_rgba(242,181,58,0.28)]",
    imageSrc: "/images/pillar-elevate-3d.jpg",
    imageAlt: "3D frosted glass brand and growth design display",
    deliverables: [
      "UI/UX & Design System Challenges",
      "AI Visual & Launch Campaign Labs",
      "Verified Internship Credentials",
    ],
    statValue: "Proof-of-Work",
    statLabel: "no theory-only tests",
    ctaLabel: "Preview Sprint Path",
    learnerTasks: [
      { id: "b1", title: "Redesign a SaaS hero & component token set", level: "Beginner", xp: 150 },
      { id: "b2", title: "Produce an AI-assisted product launch storyboard", level: "Intermediate", xp: 250 },
      { id: "b3", title: "Ship a responsive interactive landing page", level: "Advanced", xp: 400 },
    ],
  },
];
