import Link from "next/link";
import { FileText, Layers, Link2 } from "lucide-react";

export type ActiveTask = "task-1" | "task-2" | "task-3";

interface TaskSwitcherProps {
  activeTask: ActiveTask;
}

/**
 * Compact top switcher bar linking Task 1 (Studio Showcase), Task 2 (Link-in-Bio),
 * and Task 3 (Beginner Prompt Log). Uses Task 1's Indigo Night, Celadon Sage, and Kintsugi Gold tokens.
 */
export function TaskSwitcher({ activeTask }: TaskSwitcherProps) {
  return (
    <div className="sticky top-0 z-40 border-b border-[#A9CDBE]/12 bg-[#080f1e]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] uppercase text-[#A9CDBE]/65 sm:gap-2 sm:text-[11px]">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F2B53A] shadow-[0_0_8px_#F2B53A]" />
          <span>Nexlevr</span>
          <span className="hidden text-[#A9CDBE]/35 sm:inline">·</span>
          <span className="hidden sm:inline">Tasks</span>
        </div>

        <nav
          aria-label="Task switcher"
          className="inline-flex items-center gap-1 rounded-full border border-[#A9CDBE]/20 bg-[#0B1325]/90 p-1"
        >
          <Link
            href="/task-1"
            className={`inline-flex min-h-[32px] items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium tracking-wide transition sm:px-3.5 sm:text-xs ${
              activeTask === "task-1"
                ? "bg-[#F2B53A] text-[#0B1325] font-semibold shadow-[0_0_16px_rgba(242,181,58,0.35)]"
                : "text-[#A9CDBE]/80 hover:text-[#F2B53A]"
            }`}
          >
            <Layers className="h-3.5 w-3.5 shrink-0" />
            <span>Task 1</span>
            <span className="hidden md:inline text-[10px] opacity-80">
              · Studio
            </span>
          </Link>

          <Link
            href="/task-2"
            className={`inline-flex min-h-[32px] items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium tracking-wide transition sm:px-3.5 sm:text-xs ${
              activeTask === "task-2"
                ? "bg-[#F2B53A] text-[#0B1325] font-semibold shadow-[0_0_16px_rgba(242,181,58,0.35)]"
                : "text-[#A9CDBE]/80 hover:text-[#F2B53A]"
            }`}
          >
            <Link2 className="h-3.5 w-3.5 shrink-0" />
            <span>Task 2</span>
            <span className="hidden md:inline text-[10px] opacity-80">
              · Link-in-Bio
            </span>
          </Link>

          <Link
            href="/task-3"
            className={`inline-flex min-h-[32px] items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium tracking-wide transition sm:px-3.5 sm:text-xs ${
              activeTask === "task-3"
                ? "bg-[#F2B53A] text-[#0B1325] font-semibold shadow-[0_0_16px_rgba(242,181,58,0.35)]"
                : "text-[#A9CDBE]/80 hover:text-[#F2B53A]"
            }`}
          >
            <FileText className="h-3.5 w-3.5 shrink-0" />
            <span>Task 3</span>
            <span className="hidden md:inline text-[10px] opacity-80">
              · Prompt Log
            </span>
          </Link>
        </nav>
      </div>
    </div>
  );
}
