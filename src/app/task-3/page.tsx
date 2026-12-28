import type { Metadata } from "next";
import { TaskSwitcher } from "@/components/TaskSwitcher";
import { NexlevrPromptLog } from "@/components/task-3/NexlevrPromptLog";

export const metadata: Metadata = {
  title: "Task 3 · Nexlevr — AI Development Prompt Log",
  description:
    "Task 3 (Beginner): One-page AI Development Prompt Log for NexLevr documenting 6 real prompts, AI mistakes, and iterative fixes alongside the downloadable A4 PDF.",
};

export default function Task3Page() {
  return (
    <div className="flex min-h-screen flex-1 flex-col">
      <TaskSwitcher activeTask="task-3" />
      <main className="flex-1">
        <NexlevrPromptLog />
      </main>
    </div>
  );
}
