export type PromptStageCategory = "all" | "analysis" | "design" | "engineering";

export interface PromptLogRecord {
  id: string;
  number: string;
  stage: string;
  category: Exclude<PromptStageCategory, "all">;
  promptGiven: string;
  aiMistake: string;
  myFixQuote: string;
  myFixDetail: string;
}

export const PROMPT_LOG_META = {
  questLabel: "Quest 3 · Beginner · AI-Native Full Stack",
  xpBadge: "+100 XP",
  title: "AI Development Prompt Log",
  subtitle: "NexLevr Task — Developer Workflow & Iteration Record",
  projectContext:
    "While building the NexLevr Next.js 16 project (separating the Task 1 Studio Showcase at /task-1 and implementing the Task 2 Link-in-Bio Hub at / and /task-2), I used an AI coding assistant across architecture, design-system alignment, layout engineering, and QA. This log documents the exact prompts I wrote, the real code and UI mistakes produced, and the refined engineering instructions that resolved them (verified at commit f1ad158).",
  conclusion:
    "Structured, constraint-driven prompting accelerated codebase refactoring and Next.js 16 feature delivery, while code and visual reviews caught real defects in early AI outputs—including un-namespaced root files, a mobile-only then lopsided desktop layout, an invalid Tailwind v4 xs: utility, and uneven tablet grid wrapping. Enforcing Task 1's design tokens, static-safe routing, and end-to-end build verification turned initial drafts into a cohesive, responsive production app.",
  pdfPath: "/NexLevr_AI_Development_Prompt_Log.pdf",
  pdfFilename: "NexLevr_AI_Development_Prompt_Log.pdf",
  repoUrl: "https://github.com/vasanth4597/Nexlevr",
  commitHash: "f1ad158",
  stack: ["Next.js 16.5.3", "React 19", "TypeScript", "Tailwind CSS v4"],
  winCondition: "A one-page log with at least 5 prompts and fixes.",
} as const;

export const PROMPT_LOG_RECORDS: PromptLogRecord[] = [
  {
    id: "analysis",
    number: "01",
    stage: "Architecture & Codebase Discovery",
    category: "analysis",
    promptGiven:
      "Before writing new code, audit the Nexlevr Next.js 16 repository (src/, public/, next.config.ts, package.json). Understand Task 1's architecture, plan clean route separation for /task-1 and /task-2 without duplicating dependencies, and verify all official Nexlevr URLs from source.",
    aiMistake:
      "Task 1 lived directly at the root / route with un-namespaced paths (src/components/, src/data/nexlevrServices.ts), and initial link lookup relied on generic search summaries instead of reading nexlevr.app markup and github.com/Nexlevr directly.",
    myFixQuote:
      "Keep one Next.js project, isolate Task 1 into task-1/ modules, and verify every Nexlevr URL from source.",
    myFixDetail:
      "Separated Task 1 into src/app/task-1, src/components/task-1/, and src/data/task-1/, verified all 5 official Nexlevr URLs on nexlevr.app and github.com/Nexlevr, and created dedicated /task-1 and /task-2 routes.",
  },
  {
    id: "design-audit",
    number: "02",
    stage: "Design System Audit & Brand Alignment",
    category: "design",
    promptGiven:
      "Audit Task 1's visual tokens in globals.css, NexlevrServicesSection.tsx, and SpotlightCard.tsx—colours, font stack, frosted surfaces, borders, and glow effects. Reference nexlevr.app for link data, but preserve Task 1's visual identity instead of introducing a conflicting theme.",
    aiMistake:
      "The Quest 2 spec mentioned a dark background with red accents (matching nexlevr.app's #000 and #D23434 palette), risking a jarring visual split across /task-1 and /task-2.",
    myFixQuote:
      "Base Task 2's colour palette, typography, and surface styling strictly on Task 1.",
    myFixDetail:
      "Enforced #0B1325 Indigo Night, #0f1930/85 glass cards, #A9CDBE Celadon Sage, #F2B53A Kintsugi Gold, Cormorant Garamond / Inter / JetBrains Mono fonts, Kintsugi SVG lines, and the masked nexlevr-mark.png emblem.",
  },
  {
    id: "ui-ux",
    number: "03",
    stage: "Layout Architecture & Visual Hierarchy",
    category: "design",
    promptGiven:
      "Build NexlevrLinkInBio.tsx as a flagship desktop-and-mobile Link Hub matching Task 1's spatial balance. Avoid a cramped single-column card on wide screens or unbalanced grids; keep visual weight and row alignment even across every section.",
    aiMistake:
      "The first pass locked the layout to a narrow max-w-[460px] column on desktop, leaving wide empty margins. The second 5/7 split (lg:col-span-5 + lg:col-span-7) then created mismatched column heights and an uneven trailing row.",
    myFixQuote:
      "Design Task 2 full-width for Windows desktop, responsive on mobile, and align every row evenly.",
    myFixDetail:
      "Refactored to Task 1's symmetric max-w-6xl layout: a balanced 50/50 hero, full-width featured Website card, equal-height 4-column channel grid (lg:grid-cols-4), and 5-column Quick Copy bar (lg:grid-cols-5).",
  },
  {
    id: "palette",
    number: "04",
    stage: "Component Consistency & Tailwind v4 Tokens",
    category: "design",
    promptGiven:
      "Audit all interactive states across TaskSwitcher.tsx and Task 2 cards—hover glows, borders, badge contrast, font sizing, and Tailwind v4 breakpoints—so every component maintains consistent contrast and clean rendering at every viewport.",
    aiMistake:
      "TaskSwitcher.tsx used an invalid Tailwind v4 xs: prefix (hidden xs:inline sm:inline) beside a separator dot, leaving an orphaned '· Archive' label under 640px. Filter tabs also lacked whitespace-nowrap, and card descriptions wrapped unevenly.",
    myFixQuote:
      "Remove invalid breakpoint classes, lock consistent card heights, and standardize active/hover contrast tokens.",
    myFixDetail:
      "Replaced xs: with a clean < sm fallback (Nexlevr on mobile, Nexlevr · Tasks on desktop), added whitespace-nowrap on pills, enforced min-h-[2.4rem] 2-line clamps, and matched Spotlight gold hairlines.",
  },
  {
    id: "functionality",
    number: "05",
    stage: "Module Refactoring, Next.js 16 Rules & Verification",
    category: "engineering",
    promptGiven:
      "Update relocated Task 1 imports, implement Task 2 category filtering, clipboard copy, and Web Share API fallback, and verify Next.js 16 Cache Components compatibility alongside full lint, TypeScript, and production build checks.",
    aiMistake:
      "Relocating Task 1 broke @/data/nexlevrServices imports across 3 components, and next.config.ts (cacheComponents: true, partialPrefetching: true) requires static-safe props rather than unguarded client route reads that risk prerender stalls.",
    myFixQuote:
      "Fix all relocated imports, keep route state static-safe, and validate with lint, tsc, and next build.",
    myFixDetail:
      "Updated @/data/task-1/nexlevrServices imports, passed activeTask explicitly to TaskSwitcher, guarded clipboard/share handlers, passed eslint, tsc --noEmit, and next build, and pushed commit f1ad158 to GitHub.",
  },
  {
    id: "responsive",
    number: "06",
    stage: "Responsive Breakpoints & Cross-Viewport QA",
    category: "engineering",
    promptGiven:
      "Verify desktop (1280px+), tablet (640px–1023px), and mobile (375px) responsiveness: ensure zero horizontal overflow, symmetrical grid wrapping, 42px+ touch targets, and working live HTTP responses for all routes and official links.",
    aiMistake:
      "On tablet viewports, placing 5 Quick Copy buttons in a 2-column sm:grid-cols-2 grid left an empty trailing slot, and filtered link views needed adaptive column counts so 1- or 2-item results wouldn't look half-empty.",
    myFixQuote:
      "Use adaptive column counts for filtered views, balanced tablet wrapping, and verify live routes end-to-end.",
    myFixDetail:
      "Combined grid-cols-1 mobile -> sm:flex-wrap tablet -> lg:grid-cols-5 desktop for Quick Copy, adaptive 1/2/4 columns for filtered channels, min-h-[42px]+ tap targets, and verified HTTP 200 on /, /task-1, and /task-2.",
  },
];
