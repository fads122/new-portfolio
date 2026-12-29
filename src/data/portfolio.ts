/**
 * ─────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT — edit everything about *you* here.
 *  Anything in [square brackets] is a placeholder to replace.
 *  Projects live in ./projects.ts.
 * ─────────────────────────────────────────────────────────────
 */

export type NavItem = { id: string; label: string };

export type SocialLink = { label: string; href: string; handle?: string };

export type SkillCategory = {
  code: string; // archive classification code, e.g. "A"
  name: string;
  note: string;
  items: string[];
};

export type ProcessStage = {
  number: string;
  title: string;
  description: string;
  glyph: "discover" | "architect" | "design" | "develop" | "refine";
};

export type TimelineEntry = {
  type: "Experience" | "Freelance" | "Education" | "Certification" | "Milestone";
  period: string;
  title: string;
  organization: string;
  description: string;
};

export const profile = {
  name: "Christian Montesor",
  /** Full legal name, decoded letter by letter in the loading sequence. */
  fullName: "Christian Lotino Montesor",
  /** Shown in the preloader and footer. Keep it short. */
  shortName: "Chan Montesor",
  title: "Full Stack Software Engineer",
  location: "Philippines",
  email: "christianmontesor@gmail.com",
  availability: {
    open: false,
    label: "Currently Software Engineer 1 at Quanby Solutions Inc.",
  },
  hero: {
    /** Display name as the hero brand — first viewport must read as *your* site. */
    headline: ["Christian", "Montesor"],
    tagline: "I build the web apps teams ship and rely on.",
    stack: ["Next.js", "Angular", "TypeScript", "Supabase"],
    intro:
      "Full stack software engineer building scalable web applications with Next.js and Angular — from secure legal and healthcare platforms to the tools teams run on every day.",
  },
  /** Put your photo in /public (e.g. /public/portrait.jpg) and set the path here. */
  portrait: "/portrait.jpg" as string | null,
  portraitAlt: "Portrait of Christian Montesor",
  about: {
    title: ["The mind", "behind the machine."],
    paragraphs: [
      "I build scalable web applications where reliable engineering meets purposeful design.",
      "As a full stack engineer I work across the whole stack with Next.js, Angular and Supabase — streamlining development workflows and automating processes so systems stay dependable as they grow.",
      "I have shipped real-time video conferencing, digital signing and role-based platforms for legal, healthcare and business teams, and I care about every module being secure, clear and easy to use.",
    ],
    background:
      "BS Information Technology graduate of Divine Word College of Legazpi (3rd Year Dean's Lister, Top 1). I joined Quanby Solutions Inc. as a trainee in January 2025, heading a development team during my internship, and grew into a Software Engineer 1 role by January 2026.",
    principles: [
      { title: "Clarity first", text: "Interfaces should explain themselves; code should too." },
      { title: "Craft in the details", text: "Timing, spacing and states are part of the product." },
      { title: "Built to last", text: "Readable, tested, maintainable systems over clever shortcuts." },
    ],
    facts: [
      { label: "Role", value: "Full Stack Software Engineer" },
      { label: "Currently", value: "Quanby Solutions Inc." },
      { label: "Education", value: "BS Information Technology" },
    ],
  },
  contact: {
    title: ["Have an idea?", "Let's build it."],
    text: "Every great digital experience begins with a conversation.",
  },
};

export const navItems: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "works", label: "Works" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
];

export const socials: SocialLink[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/chan-montesor", handle: "/in/chan-montesor" },
  { label: "GitHub", href: "https://github.com/fads122", handle: "@fads122" },
];

export const skills: SkillCategory[] = [
  {
    code: "A",
    name: "Frontend",
    note: "Interfaces, interaction & rendering",
    items: ["Next.js", "React.js", "Angular", "TypeScript", "Tailwind CSS"],
  },
  {
    code: "B",
    name: "Backend & Data",
    note: "Services, databases & ORMs",
    items: ["Supabase", "PostgreSQL", "MySQL", "Drizzle", "Prisma"],
  },
  {
    code: "C",
    name: "Mobile",
    note: "Cross-platform apps",
    items: ["Flutter", "Dart"],
  },
  {
    code: "D",
    name: "Tools & AI Workflow",
    note: "Versioning, collaboration & AI-assisted development",
    items: ["Git", "GitHub", "Claude Code", "Codex", "OpenClaw"],
  },
];

export const processStages: ProcessStage[] = [
  {
    number: "01",
    title: "Discover",
    description: "Understanding the problem and identifying opportunities.",
    glyph: "discover",
  },
  {
    number: "02",
    title: "Architect",
    description: "Planning the structure, architecture, and technical direction.",
    glyph: "architect",
  },
  {
    number: "03",
    title: "Design",
    description: "Creating intuitive interfaces and meaningful experiences.",
    glyph: "design",
  },
  {
    number: "04",
    title: "Develop",
    description: "Building scalable, reliable, and maintainable software.",
    glyph: "develop",
  },
  {
    number: "05",
    title: "Refine",
    description: "Testing, optimizing, and polishing every detail.",
    glyph: "refine",
  },
];

export const timeline: TimelineEntry[] = [
  {
    type: "Experience",
    period: "Jan 2026 — Present",
    title: "Software Engineer 1",
    organization: "Quanby Solutions Inc.",
    description:
      "Member of the team building a Supreme Court–accredited digital notarization system with blockchain document integrity, KYC verification, WebRTC video conferencing and secure digital signing. Built the doctor and patient modules of a digital hospital system, including its real-time video consultation suite, and the Auditor, Patient and Billing portals of an electronic medical record system.",
  },
  {
    type: "Experience",
    period: "Jun 2025 — Jan 2026",
    title: "Junior Software Engineer",
    organization: "Quanby Solutions Inc.",
    description:
      "Engineered QLegal's real-time messaging and video conferencing modules for remote electronic notarization, an in-house digital signing platform, and QSign's multi-tier organization hierarchy. Architected an inventory system with delivery tracking, asset borrowing and project costing, and extended modules across a unified accounting and operations platform.",
  },
  {
    type: "Experience",
    period: "Jan 2025 — Jun 2025",
    title: "Software Developer Trainee (OJT)",
    organization: "Quanby Solutions Inc.",
    description:
      "Headed a development team during the internship and spearheaded the initial development of the QSales platform — its inventory management architecture and core database schemas.",
  },
  {
    type: "Education",
    period: "Aug 2021 — Jun 2025",
    title: "BS Information Technology",
    organization: "Divine Word College of Legazpi",
    description: "Thesis: KodiGrow — an interactive learning platform for Divine Word College of Legazpi.",
  },
  {
    type: "Milestone",
    period: "3rd Year",
    title: "Dean's Lister — Top 1",
    organization: "Divine Word College of Legazpi",
    description: "Ranked first on the Dean's List in the third year of the BS Information Technology program.",
  },
  {
    type: "Education",
    period: "Jun 2016 — Jul 2018",
    title: "Science, Technology, Engineering and Mathematics (STEM)",
    organization: "Legazpi City Science High School",
    description: "STEM strand.",
  },
];
