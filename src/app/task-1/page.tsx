import type { Metadata } from "next";
import { TaskSwitcher } from "@/components/TaskSwitcher";
import { NexlevrServicesSection } from "@/components/task-1/NexlevrServicesSection";

export const metadata: Metadata = {
  title: "Task 1 · Nexlevr — AI Innovation & Business Growth Studio",
  description:
    "Task 1: Interactive rebuild of nexlevr.app featuring AI Agents & Automation, Custom AI Products, Elevate Brands, and Proof-of-Work Internships.",
};

export default function Task1Page() {
  return (
    <div className="flex min-h-screen flex-1 flex-col">
      <TaskSwitcher activeTask="task-1" />
      <main className="flex-1">
        <NexlevrServicesSection />
      </main>
    </div>
  );
}
