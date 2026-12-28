import type { Metadata } from "next";
import { TaskSwitcher } from "@/components/TaskSwitcher";
import { NexlevrLinkInBio } from "@/components/task-2/NexlevrLinkInBio";

export const metadata: Metadata = {
  title: "Nexlevr — Link in Bio & AI Innovation Studio",
  description:
    "Nexlevr link-in-bio page connecting Official Website, WhatsApp Channel, Instagram, LinkedIn, and GitHub, alongside Task 1 Studio showcase.",
};

export default function Home() {
  return (
    <div className="flex min-h-screen flex-1 flex-col">
      <TaskSwitcher activeTask="task-2" />
      <main className="flex-1">
        <NexlevrLinkInBio />
      </main>
    </div>
  );
}
