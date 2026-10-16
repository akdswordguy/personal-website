export type ProductStatus = "coming-soon" | "available" | "sold-out" | "archived";

export interface Product {
  id: string;
  slug: string;
  name: string;
  edition?: string;
  shortDescription: string;
  description: string;
  category: "Software" | "Hardware & Tools" | "Digital Goods" | "Studio Goods";
  price: number | null; // null for unpriced upcoming drops to avoid fake prices
  currency: string;
  images: string[];
  status: ProductStatus;
  featured: boolean;
  availability: string;
  externalUrl?: string | null;
  specs: { label: string; value: string }[];
  launchPhase: string;
  releaseYear: string;
}

export const products: Product[] = [
  {
    id: "kira-spec-01",
    slug: "kira-terminal-kit",
    name: "KIRA Command Console & Workspace Palette",
    edition: "Studio Drop 01",
    shortDescription: "A precision keyboard-driven developer dashboard and command palette designed for high-focus deep work.",
    description:
      "Engineered for software developers who prefer tactile keyboard shortcuts over bloated dashboards. KIRA Command Console unifies system monitors, local git trees, background tasks, and scratchpad telemetry in an ultra-minimal high-contrast dark aesthetic.",
    category: "Software",
    price: null, // Honest null: upcoming product, no fake prices
    currency: "USD",
    images: ["/store/kira-console.svg"],
    status: "coming-soon",
    featured: true,
    availability: "Prototype Stage · Q3 2026",
    externalUrl: null,
    specs: [
      { label: "Architecture", value: "Tauri + Rust Backend / React Frontend" },
      { label: "Memory Footprint", value: "< 35MB RAM Idle" },
      { label: "Integrations", value: "Git, Local Shell, Process Watcher" },
      { label: "License", value: "Community Core + Pro Extensions" },
    ],
    launchPhase: "Hardware & Software Co-Design",
    releaseYear: "2026",
  },
  {
    id: "kira-spec-02",
    slug: "kira-desk-macro-pad",
    name: "KIRA Tactile Rotary Macro Unit",
    edition: "Hardware Lab 01",
    shortDescription: "A minimalist 4-key mechanical macropad with a precision knurled aluminum encoder for developer workflows.",
    description:
      "A boutique hardware project exploring industrial design and firmware programming. Features hot-swappable mechanical switches, custom QMK/VIAL firmware, and anodized aluminum enclosure for immediate audio scrubbing, git commit shortcuts, and IDE context switching.",
    category: "Hardware & Tools",
    price: null,
    currency: "USD",
    images: ["/store/kira-macropad.svg"],
    status: "coming-soon",
    featured: true,
    availability: "Design Validation Phase",
    externalUrl: null,
    specs: [
      { label: "Enclosure", value: "CNC Milled Anodized 6061 Aluminum" },
      { label: "Firmware", value: "QMK / VIAL Compatible" },
      { label: "Connectivity", value: "USB-C High-Speed Detachable" },
      { label: "Switches", value: "Hot-Swap Kailh Sockets" },
    ],
    launchPhase: "CAD & PCB Prototyping",
    releaseYear: "2026",
  },
  {
    id: "kira-spec-03",
    slug: "kira-micro-saas-starter",
    name: "KIRA Full-Stack Systems Starter Kit",
    edition: "Developer Release",
    shortDescription: "An opinionated, production-grade template for building high-concurrency Python & Next.js applications.",
    description:
      "Distilling hundreds of hours of system development into a hardened template. Includes verified JWT/OAuth authentication, Celery/Redis queue templates, rate-limiting middlewares, and Stripe/Razorpay webhook scaffolding ready for production.",
    category: "Digital Goods",
    price: null,
    currency: "USD",
    images: ["/store/kira-starter.svg"],
    status: "coming-soon",
    featured: false,
    availability: "Private Testing Cohort",
    externalUrl: null,
    specs: [
      { label: "Stack", value: "Next.js 16, Python / FastAPI, PostgreSQL" },
      { label: "Auth", value: "Session & Token Auth with RBAC" },
      { label: "Testing", value: "Pytest & Playwright Suite Included" },
      { label: "Deployment", value: "Docker Compose & Vercel Blueprints" },
    ],
    launchPhase: "Documentation & Boilerplate Polish",
    releaseYear: "2026",
  },
];

export const storeCategories = [
  "All",
  "Software",
  "Hardware & Tools",
  "Digital Goods",
  "Studio Goods",
] as const;
