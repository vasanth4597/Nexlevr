import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nexlevr — AI Innovation Studio, Link-in-Bio & Prompt Log",
  description:
    "Nexlevr Tasks archive: Task 1 (AI Innovation & Business Growth Studio), Task 2 (Nexlevr Link-in-Bio), and Task 3 (AI Development Prompt Log).",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#0B1325] text-[#e6f0ec] selection:bg-[#F2B53A]/30 selection:text-[#ffe599]">
        {children}
      </body>
    </html>
  );
}
