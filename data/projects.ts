export type ProjectStatus = "live" | "research" | "shipped" | "archived";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  year: string;
  period: string;
  status: ProjectStatus;
  category: "Research" | "Production" | "Tooling" | "Mobile" | "Learning";
  stack: string[];
  outcome?: string;
  href?: string;
  repo?: string;
  demo?: string;
  featured?: boolean;
  /** Optional motion preview used only by selected-work cards. */
  featuredVideo?: string;
  hasCaseStudy?: boolean;
  /** Square thumbnail (recommend 320×320). If absent, a placeholder is rendered. */
  image?: string;
  /** Wide hero banner for case study pages (recommend 1600×900). */
  hero?: string;
  /**
   * Optional autoplaying video to use in place of the hero image on the
   * case study page (autoplay + loop + muted + playsInline). When set, the
   * `hero` image acts as the poster while the video loads.
   */
  heroVideo?: string;
  /**
   * How to fit the hero image/video inside the 16:9 container.
   * - `cover` (default): fills the box, may crop the image.
   * - `contain`: shows the whole image with letterboxing. Use for UI
   *   screenshots that shouldn't be cropped.
   */
  heroFit?: "cover" | "contain";
  /** Stippled album cover used on the Projects grid and case-study header. */
  album?: string;
  /** Short area label shown on the album card, e.g. "Agent infrastructure". */
  area?: string;
  /** Status label shown on the album card, e.g. "Live · 2026". */
  badge?: { mark: string; label: string };
  /** Album card copy when it differs from the case-study tagline. */
  cardTagline?: string;
  /** Extra links shown on the album card besides Case study / Live / GitHub. */
  cardLinks?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "kerna",
    title: "Kerna",
    tagline:
      "A trust layer that puts policy, budgets, approvals, isolation, and receipts around AI-agent tool use.",
    year: "2026",
    period: "2026",
    status: "live",
    category: "Tooling",
    stack: ["Rust", "MCP", "SQLite", "Python", "TypeScript"],
    outcome: "Fail-closed policy | approval queue | persistent receipts",
    repo: "https://github.com/premxai/kerna",
    demo: "https://kerna.run/",
    featured: true,
    featuredVideo: "/projects/kerna-home.mp4",
    hasCaseStudy: true,
    image: "/projects/kerna-work.webp",
    hero: "/projects/kerna-hero.png",
    heroFit: "contain",
    album: "/images/albums/kerna.webp",
    area: "Agent infrastructure",
    badge: { mark: "●", label: "Live · 2026" },
  },
  {
    slug: "jobclaw",
    title: "Nori",
    tagline:
      "AI job discovery platform backed by a registry covering 31,000+ companies.",
    year: "2026",
    period: "2026 - present",
    status: "live",
    category: "Tooling",
    stack: ["Python", "FastAPI", "Next.js", "Redis", "PostgreSQL", "Docker"],
    outcome: "120+ matches/day | 95% duplicate filtering",
    repo: "https://github.com/premxai/jobclaw",
    demo: "https://www.norinote.xyz/",
    featured: true,
    featuredVideo: "/projects/nori-home.mp4",
    hasCaseStudy: true,
    image: "/projects/nori-work.webp",
    hero: "/projects/jobclaw-hero.png",
    heroFit: "contain",
    album: "/images/albums/nori.webp",
    area: "Job discovery",
    badge: { mark: "●", label: "Live · 2026" },
    cardTagline: "AI job discovery backed by a registry of 31,000+ companies, now growing into Norinote, a personal job agent.",
  },
  {
    slug: "cryo",
    title: "Cryo",
    tagline:
      "Search a frozen pre-2022 corpus with BM25, semantic reranking, provenance, and agent-ready MCP tools.",
    year: "2026",
    period: "2026",
    status: "live",
    category: "Tooling",
    stack: ["Python", "FastAPI", "Meilisearch", "Qdrant", "MCP"],
    outcome: "REST API | Python SDK | 4 MCP tools",
    repo: "https://github.com/premxai/cryo",
    demo: "https://www.cryoweb.xyz/",
    featured: true,
    featuredVideo: "/projects/cryo-home.mp4",
    hasCaseStudy: true,
    image: "/projects/cryo-work.webp",
    hero: "/projects/cryo-hero.jpg",
    heroFit: "contain",
    album: "/images/albums/cryo.webp",
    area: "Search",
    badge: { mark: "●", label: "Live · 2026" },
    cardTagline: "Search a frozen pre-2022 web corpus with BM25, semantic reranking, provenance and agent-ready MCP tools.",
  },
  {
    slug: "emotion-engine",
    title: "Emotion Engine",
    tagline:
      "A 72-feature LSTM rediscovers fear, grief, and suspicion from zero hardcoded rules.",
    year: "2026",
    period: "Feb 2026 – Apr 2026",
    status: "research",
    category: "Research",
    stack: ["PyTorch", "Python", "Django", "Custom sim engine"],
    outcome: "p = 3.3e-113 across 205,940 agent-step records",
    repo: "https://github.com/premxai/emotion_engine",
    demo: "https://echotown.live/",
    featured: false,
    hasCaseStudy: true,
    image: "/projects/emotion-engine-work.webp",
    hero: "/projects/emotion-engine-hero.png",
    heroVideo: "/projects/emotion-engine-hero.mp4",
    album: "/images/albums/emotion-engine.webp",
    area: "Multi-agent simulation",
    badge: { mark: "○", label: "Research · 2026" },
  },
  {
    slug: "llm-routing",
    title: "Multi-Model LLM Routing",
    tagline:
      "Production routing across 3 foundation models, cutting p95 latency from 4s to 1.5s.",
    year: "2024",
    period: "Feb 2024 – Jul 2024",
    status: "shipped",
    category: "Production",
    stack: ["LiteLLM", "AWS Bedrock", "SageMaker", "CloudWatch", "Python"],
    outcome: "$45K to $37K monthly spend | 42% fewer incidents | 35% lower MTTD",
    featured: true,
    hasCaseStudy: true,
    image: "/projects/llm-routing.png",
    hero: "/projects/llm-routing-hero.png",
  },
  {
    slug: "packai",
    title: "PackAI",
    tagline:
      "VS Code extension that orchestrates Claude, Copilot, and Codex in parallel via DAG planning.",
    year: "2026",
    period: "2026",
    status: "shipped",
    category: "Tooling",
    stack: ["TypeScript", "Node.js", "VS Code API", "LLM APIs"],
    outcome: "Completed 68% of previously failed benchmark tasks",
    cardLinks: [{ label: "Marketplace", href: "https://marketplace.visualstudio.com/items?itemName=premxai.packai" }],
    repo: "https://github.com/premxai/PackAI",
    demo: "https://marketplace.visualstudio.com/items?itemName=premxai.packai",
    featuredVideo: "/projects/packai-home.mp4",
    hasCaseStudy: true,
    image: "/projects/packai-work.webp",
    hero: "/projects/packai-hero.png",
    heroFit: "contain",
    album: "/images/albums/packai.webp",
    area: "Developer tools",
    badge: { mark: "●", label: "Shipped · 2026" },
    cardTagline: "VS Code extension that runs Claude, Copilot and Codex in parallel using DAG planning.",
  },
  {
    slug: "sushi",
    title: "Sushi",
    tagline: "Premium EDA platform for automated data quality, stats, and visualizations.",
    year: "2026",
    period: "2026",
    status: "live",
    category: "Tooling",
    stack: ["Python", "FastAPI", "Next.js", "Plotly", "SQLite"],
    outcome: "0-100 quality scoring | outlier analysis | 6 supported formats",
    repo: "https://github.com/premxai/sushi-eda",
    demo: "https://trysushi.xyz/",
    featured: false,
    featuredVideo: "/projects/sushi-home.mp4",
    hasCaseStudy: true,
    image: "/projects/sushi-work.webp",
    hero: "/projects/sushi.png",
    heroFit: "contain",
    album: "/images/albums/sushi.webp",
    area: "Data tools",
    badge: { mark: "●", label: "Live · 2026" },
  },
  {
    slug: "papermind",
    title: "PaperMind",
    tagline: "Autonomous arXiv research assistant orchestrating 5 specialized agents.",
    year: "2026",
    period: "Jan 2026 – May 2026",
    status: "shipped",
    category: "Tooling",
    stack: ["FastAPI", "Streamlit", "FAISS", "PyPDF", "OpenAI"],
    outcome: "Literature, methods, results, critique, and gap synthesis agents",
    repo: "https://github.com/premxai/papermind",
    hasCaseStudy: true,
    image: "/projects/papermind-work.webp",
    hero: "/projects/papermind-hero.png",
  },
  {
    slug: "agloe",
    title: "Agloe",
    tagline:
      "Trap streets for AI agent swarms: trace a copied mistake back to the exact copy it came from.",
    year: "2026",
    period: "Oct 2026",
    status: "research",
    category: "Research",
    stack: ["Python", "JavaScript", "Statistics", "LLM agents", "pytest"],
    outcome: "70% vs 35% sources named | 25-50% to 100% traceable | 83% to 8% re-check",
    repo: "https://github.com/premxai/agloe",
    hasCaseStudy: true,
    image: "/projects/agloe-work.webp",
    hero: "/projects/agloe-hero.png",
    heroVideo: "/projects/agloe-hero.mp4",
    heroFit: "contain",
    album: "/images/albums/agloe.webp",
    area: "Agent provenance",
    badge: { mark: "○", label: "Research · 2026" },
  },
  {
    slug: "prism",
    title: "Prism",
    tagline:
      "Point at anything on your screen and watch it teach: model-chosen lessons drawn step by step over your own window.",
    year: "2026",
    period: "2026",
    status: "live",
    category: "Tooling",
    stack: ["TypeScript", "Screen Capture API", "KaTeX", "zod"],
    outcome: "Every step schema-checked | LaTeX validated | no install",
    repo: "https://github.com/premxai/Prism",
    demo: "https://prism-silk-seven.vercel.app",
    album: "/images/albums/prism.webp",
    area: "Learning tools",
    badge: { mark: "●", label: "Live · New" },
  },
  {
    slug: "bridge",
    title: "Bridge",
    tagline:
      "When something breaks between companies, each company’s own agent fixes it together and ships a PR a human approves.",
    year: "2026",
    period: "2026",
    status: "research",
    category: "Tooling",
    stack: ["Agent Relay", "Freestyle VMs", "GitHub"],
    outcome: "3 companies | 3 coding agents | 1 shared incident file",
    repo: "https://github.com/premxai/bridge-platform",
    album: "/images/albums/bridge.webp",
    area: "Multi-agent ops",
    badge: { mark: "◆", label: "Hackathon · New" },
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

/** The nine album cards on /projects, in display order. */
const albumOrder = ["kerna", "jobclaw", "cryo", "prism", "emotion-engine", "packai", "sushi", "agloe", "bridge"];

export const albumProjects = albumOrder.map((slug) => projects.find((p) => p.slug === slug)!);

export type GithubProject = {
  title: string;
  description: string;
  tags: string;
  repo?: string;
  /** Internal page (case study or essay). When set, the row links here. */
  href?: string;
  thumb: string;
};

export const githubProjects: GithubProject[] = [
  {
    title: "Ripple",
    description:
      "Test a launch video on a town of ten AI residents, each running a model from a different lab, before you post it.",
    tags: "Multi-agent · hackathon",
    repo: "https://github.com/premxai/Ripple",
    thumb: "/images/thumbs/ripple.webp",
  },
  {
    title: "Multi-Model LLM Routing",
    description:
      "Production routing across 3 foundation models at Concentrix + Webhelp, cutting p95 latency from 4s to 1.5s.",
    tags: "LiteLLM · Bedrock · case study",
    href: "/projects/llm-routing",
    thumb: "/images/thumbs/llm-routing.webp",
  },
  {
    title: "QuantRAG",
    description:
      "Grounded financial research copilot over SEC filings, with claim-level hallucination checks and abstention.",
    tags: "FAISS · BM25 · cross-encoder",
    repo: "https://github.com/premxai/quantrag",
    thumb: "/images/thumbs/quantrag.webp",
  },
  {
    title: "PaperMind",
    description:
      "Research assistant that coordinates agents for literature, methods, results, critique and research-gap synthesis.",
    tags: "FastAPI · Streamlit · FAISS",
    repo: "https://github.com/premxai/papermind",
    href: "/projects/papermind",
    thumb: "/images/thumbs/papermind.webp",
  },
  {
    title: "Transformer from Scratch",
    description:
      "Encoder–decoder transformer written with raw PyTorch tensor ops: attention, masks, positional encoding.",
    tags: "PyTorch · paired with an essay",
    repo: "https://github.com/premxai/transformer-from-scratch",
    href: "/writing/transformer-from-scratch",
    thumb: "/images/thumbs/transformer.webp",
  },
  {
    title: "Video Search Platform",
    description: "Natural-language video search with scene detection, CLIP embeddings and timestamped matches.",
    tags: "CLIP · Qdrant · OpenCV · React",
    repo: "https://github.com/premxai/video-search-platform",
    thumb: "/images/thumbs/video-search.webp",
  },
  {
    title: "Document Intelligence System",
    description: "Multi-agent document processing: OCR, structured extraction, semantic search and grounded question answering.",
    tags: "LangGraph · Qdrant · Tesseract",
    repo: "https://github.com/premxai/document-intelligence-system",
    thumb: "/images/thumbs/document-intelligence.webp",
  },
  {
    title: "Kubernetes MLOps Pipeline",
    description: "Reference pipeline for training, deployment, artifact tracking and monitoring on Kubernetes.",
    tags: "Terraform · MLflow · Prometheus",
    repo: "https://github.com/premxai/Production-MLOps-Pipeline-Kubernetes",
    thumb: "/images/thumbs/kubernetes-mlops.webp",
  },
];
