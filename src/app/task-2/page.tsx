import type { Metadata } from "next";
import { TaskSwitcher } from "@/components/TaskSwitcher";
import { NexlevrLinkInBio } from "@/components/task-2/NexlevrLinkInBio";

export const metadata: Metadata = {
  title: "Task 2 · Nexlevr — Link in Bio",
  description:
    "Task 2: Mobile-first Nexlevr link-in-bio page connecting Official Website, WhatsApp Channel, Instagram, LinkedIn, and GitHub.",
};

export default function Task2Page() {
  return (
    <div className="flex min-h-screen flex-1 flex-col">
      <TaskSwitcher activeTask="task-2" />
      <main className="flex-1">
        <NexlevrLinkInBio />
      </main>
    </div>
  );
}
