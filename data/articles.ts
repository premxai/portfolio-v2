export type ArticleTopic =
  | "ML Fundamentals"
  | "Inference"
  | "Agents"
  | "Evaluation"
  | "Notes";

export type Article = {
  slug: string;
  title: string;
  tagline: string;
  date: string; // ISO-ish: "2025-04-12"
  readMinutes: number;
  topic: ArticleTopic;
  /** Show on the home page writing teaser when true. */
  featured?: boolean;
  /** External URL. When set, the card links out instead of routing internally. */
  href?: string;
  /** Stippled cover used on /writing. */
  cover: string;
  /** Card eyebrow, e.g. "ML fundamentals · Apr 2025". */
  eyebrow: string;
  /** Right-hand card tag, e.g. "12 min" or "From README". */
  tag: { label: string; tone: "forest" | "muted" };
  cta: string;
};

export const articles: Article[] = [
  {
    slug: "transformer-from-scratch",
    title: "Transformer from Scratch",
    tagline:
      '"Attention Is All You Need" reimplemented in raw PyTorch: what I learned by typing every line.',
    date: "2025-04-20",
    readMinutes: 12,
    topic: "ML Fundamentals",
    featured: true,
    cover: "/images/writing/transformer.webp",
    eyebrow: "ML fundamentals · Apr 2025",
    tag: { label: "● 12 min", tone: "forest" },
    cta: "Read post →",
  },
  {
    slug: "59-4-lab-report",
    title: "59.4: coaching a frozen model through a grid emergency",
    tagline:
      "How nightly notebook edits took a frozen Qwen3-30B from 0/8 to 6/8 unseen storms, and why Track A still disagrees.",
    date: "2026-10-11",
    readMinutes: 0,
    topic: "Evaluation",
    href: "https://github.com/premxai/59.4#readme",
    cover: "/images/writing/59-4-report.webp",
    eyebrow: "Environments · Lab report",
    tag: { label: "○ From README", tone: "muted" },
    cta: "Read report ↗",
  },
  {
    slug: "autofab-lab-report",
    title: "AutoFab: eight versions, one frozen exam",
    tagline:
      "From 12% to 40% on a 40-chip exam, why all eight structural changes were reverted, and why v5 vs v8 is within noise.",
    date: "2026-10-17",
    readMinutes: 0,
    topic: "Evaluation",
    href: "https://github.com/premxai/AutoFab#readme",
    cover: "/images/writing/autofab-report.webp",
    eyebrow: "Evaluations · Lab report",
    tag: { label: "○ From README", tone: "muted" },
    cta: "Read report ↗",
  },
];

export const featuredArticles = articles.filter((a) => a.featured);
