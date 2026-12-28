export type LinkCategory = "all" | "studio" | "community" | "code";

export type PlatformKind =
  | "website"
  | "whatsapp"
  | "instagram"
  | "linkedin"
  | "github";

export interface NexlevrBioLink {
  id: PlatformKind;
  title: string;
  handle: string;
  description: string;
  badge: string;
  category: Exclude<LinkCategory, "all">;
  href: string;
  featured?: boolean;
}

export interface NexlevrQuickAction {
  id: string;
  label: string;
  href: string;
  kind: "whatsapp-direct" | "calendar";
}

export const NEXLEVR_PROFILE = {
  name: "NEXLEVR",
  eyebrow: "AI Innovation & Growth Studio",
  tagline:
    "AI agents, custom AI products, high-converting brands — and free proof-of-work internships.",
  founder: "Founded by Janeesh P",
  location: "Remote · Global",
  pillarsStrip: ["AUTOMATE", "BUILD", "ELEVATE", "INTERNSHIPS"],
} as const;

export const NEXLEVR_LINKS: NexlevrBioLink[] = [
  {
    id: "website",
    title: "Official Website",
    handle: "nexlevr.app",
    description:
      "Explore AI automation, custom builds, brand growth, and free internships.",
    badge: "Studio",
    category: "studio",
    href: "https://www.nexlevr.app",
    featured: true,
  },
  {
    id: "whatsapp",
    title: "WhatsApp Channel",
    handle: "whatsapp.com/channel",
    description:
      "Join for daily AI insights, task drops, and community announcements.",
    badge: "Channel",
    category: "community",
    href: "https://whatsapp.com/channel/0029VagpP7n6RGJARH1bEJ2Z",
  },
  {
    id: "instagram",
    title: "Instagram",
    handle: "@nexlevr",
    description:
      "Visual builds, studio dispatches, and learner proof-of-work showcases.",
    badge: "Social",
    category: "community",
    href: "https://www.instagram.com/nexlevr/",
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    handle: "company/nexlevr",
    description:
      "Studio updates, founder essays, and verified internship milestones.",
    badge: "Network",
    category: "studio",
    href: "https://www.linkedin.com/company/nexlevr/",
  },
  {
    id: "github",
    title: "GitHub",
    handle: "github.com/Nexlevr",
    description:
      "Public repositories, internship task directories, and open-source code.",
    badge: "Code",
    category: "code",
    href: "https://github.com/Nexlevr",
  },
];

export const NEXLEVR_QUICK_ACTIONS: NexlevrQuickAction[] = [
  {
    id: "direct-whatsapp",
    label: "Direct WhatsApp",
    href: "https://wa.me/917603914829?text=Hi%20NexLevr",
    kind: "whatsapp-direct",
  },
  {
    id: "book-call",
    label: "Book Intro Call",
    href: "https://cal.com/janeesh",
    kind: "calendar",
  },
];
