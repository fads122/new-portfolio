/**
 * ─────────────────────────────────────────────────────────────
 *  PROJECTS — each entry becomes one exhibition room.
 *  Add, remove or reorder freely; the museum adapts to any count.
 *
 *  image:   optional path in /public (e.g. "/projects/atlas.jpg").
 *           Without it, a generated artwork is shown using `artwork`.
 *  exhibit: how the room is staged in the 3D museum.
 *           floating  – large display hovering over the floor
 *           framed    – framed piece hung on a gallery partition
 *           layered   – stacked browser windows in space
 *           cinematic – dark room with a full-width lit artwork
 * ─────────────────────────────────────────────────────────────
 */

export type ExhibitStyle = "floating" | "framed" | "layered" | "cinematic";
export type ArtworkMotif = "grid" | "orbit" | "type" | "waves";

export type Project = {
  id: string;
  number: string;
  title: string;
  category: string;
  year: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
  imageAlt?: string;
  exhibit: ExhibitStyle;
  artwork: {
    motif: ArtworkMotif;
    /** [background, ink, accent] */
    palette: [string, string, string];
    headline: string;
  };
  /** Marks example content so it is easy to spot and replace. */
  placeholder?: boolean;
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
    tech: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "GSAP"],
    githubUrl: "https://github.com/fads122/kodigrow_remake",
    exhibit: "floating",
    artwork: { motif: "grid", palette: ["#E9E4D8", "#171717", "#9C6B3E"], headline: "KodiGrow" },
  },
  {
    id: "quantify",
    number: "02",
    title: "Quantify",
    category: "Inventory Management System",
    year: "2025 — 2026",
    description:
      "An inventory management platform for businesses to track equipment and retail inventory, manage suppliers, handle bundles, and ship project proposals from one place.",
    tech: ["Next.js", "TypeScript", "Supabase", "Zod", "Recharts"],
    githubUrl: "https://github.com/fads122/ims",
    exhibit: "framed",
    artwork: { motif: "type", palette: ["#171717", "#F2F0E9", "#B4865A"], headline: "Quantify" },
  },
  {
    id: "uno-no-mercy",
    number: "03",
    title: "Uno No Mercy",
    category: "Online Card Game",
    year: "2026",
    description:
      "An in-house UNO No Mercy table: practise against bots on one device, or play together over the web from shared links — one coordinated online game instead of a physical deck and table.",
    tech: ["JavaScript", "Firebase", "Upstash Redis"],
    liveUrl: "https://uno-no-mercy-93ul.vercel.app",
    githubUrl: "https://github.com/fads122/uno-no-mercy",
    exhibit: "layered",
    artwork: { motif: "waves", palette: ["#DCD6C8", "#1E2A3A", "#C0392B"], headline: "No Mercy" },
  },
  {
    id: "digital-notarization",
    number: "04",
    title: "Digital Notarization",
    category: "Professional work · Quanby Solutions Inc.",
    year: "2025 — Present",
    description:
      "A secure digital notarization system accredited by the Supreme Court, built as part of the Quanby team. I engineered real-time messaging and WebRTC video conferencing for remote notarization, alongside blockchain document integrity, KYC verification and secure digital signing.",
    tech: ["WebRTC", "Blockchain", "KYC verification", "Digital signing"],
    exhibit: "cinematic",
    artwork: { motif: "orbit", palette: ["#0E0E0E", "#F2F0E9", "#B4865A"], headline: "Notarize" },
  },
];
