export type ProjectVisualKind = "kodigrow" | "quantify" | "uno" | "notarize";

export type Project = {
  id: string;
  number: string;
  title: string;
  category: string;
  year: string;
  description: string;
  highlights: string[];
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  visual: ProjectVisualKind;
  accent: string;
};

export const projects: Project[] = [
  {
    id: "kodigrow",
    number: "01",
    title: "KodiGrow",
    category: "Interactive Learning Platform",
    year: "2025",
    description:
      "A learning management platform for students and educators to run courses, assignments, quizzes and learning materials in one place. It began as my undergraduate thesis for Divine Word College of Legazpi.",
    highlights: [
      "Unified course, assignment, and quiz workflows for students and educators",
      "Built as undergraduate BS IT thesis for Divine Word College of Legazpi",
      "Full-stack Next.js and Supabase architecture with smooth GSAP transitions",
    ],
    tech: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "GSAP"],
    githubUrl: "https://github.com/fads122/kodigrow_remake",
    visual: "kodigrow",
    accent: "#2563EB",
  },
  {
    id: "quantify",
    number: "02",
    title: "Quantify",
    category: "Inventory Management System",
    year: "2025 — 2026",
    description:
      "An inventory management platform for businesses to track equipment and retail inventory, manage suppliers, handle bundles, and ship project proposals from one place.",
    highlights: [
      "Tracks both equipment and retail stock alongside supplier records",
      "Supports item bundling and end-to-end project proposal generation",
      "Type-safe validation with Zod and interactive analytics via Recharts",
    ],
    tech: ["Next.js", "TypeScript", "Supabase", "Zod", "Recharts"],
    githubUrl: "https://github.com/fads122/ims",
    visual: "quantify",
    accent: "#0D9488",
  },
  {
    id: "uno-no-mercy",
    number: "03",
    title: "Uno No Mercy",
    category: "Online Card Game",
    year: "2026",
    description:
      "An in-house UNO No Mercy table: practise against bots on one device, or play together over the web from shared links — one coordinated online game instead of a physical deck and table.",
    highlights: [
      "Solo practice against bots or real-time multiplayer via shareable room links",
      "Coordinated game state powered by Firebase and Upstash Redis",
      "Deployed live on Vercel for instant browser play",
    ],
    tech: ["JavaScript", "Firebase", "Upstash Redis"],
    liveUrl: "https://uno-no-mercy-93ul.vercel.app",
    githubUrl: "https://github.com/fads122/uno-no-mercy",
    visual: "uno",
    accent: "#E11D48",
  },
  {
    id: "digital-notarization",
    number: "04",
    title: "Digital Notarization",
    category: "Professional work · Quanby Solutions Inc.",
    year: "2025 — Present",
    description:
      "A secure digital notarization system accredited by the Supreme Court, built as part of the Quanby team. I engineered real-time messaging and WebRTC video conferencing for remote notarization, alongside blockchain document integrity, KYC verification and secure digital signing.",
    highlights: [
      "Supreme Court–accredited Remote Electronic Notarization (REN) platform",
      "Engineered real-time messaging and WebRTC live video conferencing modules",
      "Integrated with blockchain document integrity, KYC verification, and digital signing",
    ],
    tech: ["WebRTC", "Blockchain", "KYC verification", "Digital signing"],
    visual: "notarize",
    accent: "#4F46E5",
  },
];
