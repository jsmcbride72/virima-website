export type Swatch = {
  name: string;
  token: string;
  lightHex: string;
  darkHex: string;
  lightHsl: string;
  darkHsl: string;
  contrast: string;
};

export type SwatchGroup = {
  id: string;
  title: string;
  swatches: Swatch[];
};

/** Hex, HSL, and contrast notes copied from tailwind.config.cjs and src/index.css. */
export const SWATCH_GROUPS: SwatchGroup[] = [
  {
    id: "brand",
    title: "Brand & Accents",
    swatches: [
      {
        name: "Virima Emerald",
        token: "--primary",
        lightHex: "#15803D",
        darkHex: "#34D399",
        lightHsl: "142 72% 29%",
        darkHsl: "158 64% 52%",
        contrast: "White on #15803D is 5.02:1 (AA). #34D399 on #07111C is 9.88:1 (AA).",
      },
      {
        name: "Deep Forest",
        token: "--primary-gradient stop",
        lightHex: "#064E3B",
        darkHex: "#065F46",
        lightHsl: "164 86% 16%",
        darkHsl: "163 88% 20%",
        contrast: "White on #064E3B is 9.72:1 (AA). White on #065F46 is 7.68:1 (AA).",
      },
      {
        name: "Pine Dark",
        token: "--accent-foreground",
        lightHex: "#116B34",
        darkHex: "#047857",
        lightHsl: "143 73% 24%",
        darkHsl: "163 94% 24%",
        contrast: "White on #116B34 is 6.61:1 (AA). White on #047857 is 5.48:1 (AA). This is the light hover and the dark solid button fill.",
      },
      {
        name: "Mint",
        token: "--mint",
        lightHex: "#10B981",
        darkHex: "#10B981",
        lightHsl: "160 84% 39%",
        darkHsl: "160 84% 39%",
        contrast: "White on #10B981 is 2.54:1 (fails AA). Use mint for accents and gradient tips, not for white button labels.",
      },
      {
        name: "Cyan / Sky",
        token: "dark selected chip",
        lightHex: "#38BDF8",
        darkHex: "#38BDF8",
        lightHsl: "198 93% 60%",
        darkHsl: "198 93% 60%",
        contrast: "#07111C on #38BDF8 is 8.86:1 (AA). Dark mode uses this fill for the inverse choice chip.",
      },
      {
        name: "Gold Promo",
        token: "--gold",
        lightHex: "#F59E0B",
        darkHex: "#FBBF24",
        lightHsl: "38 92% 50%",
        darkHsl: "43 96% 56%",
        contrast: "#78350F on #FDE68A is 7.28:1 (AA). #78350F on #F59E0B is 4.22:1 (large text only). #1C1204 on #FBBF24 is 11.06:1 (AA).",
      },
    ],
  },
  {
    id: "surfaces",
    title: "Surfaces & Canvas",
    swatches: [
      {
        name: "Canvas",
        token: "--background",
        lightHex: "#F4F6F8",
        darkHex: "#07111C",
        lightHsl: "210 22% 96%",
        darkHsl: "211 60% 7%",
        contrast: "paper in Tailwind. #07111F on #F4F6F8 is 17.48:1. #F4F8FC on #07111C is 17.79:1.",
      },
      {
        name: "Card",
        token: "--card",
        lightHex: "#FFFFFF",
        darkHex: "#112236",
        lightHsl: "0 0% 100%",
        darkHsl: "212 52% 14%",
        contrast: "Light cards are white. Dark .card is #112236. #F4F8FC on #112236 is 15.07:1 (AA).",
      },
      {
        name: "Input surface",
        token: "--secondary",
        lightHex: "#FFFFFF",
        darkHex: "#0D1B2A",
        lightHsl: "0 0% 100%",
        darkHsl: "211 53% 11%",
        contrast: "Fields and .btn-line use white in light mode and #0D1B2A in dark mode. #F4F8FC on #0D1B2A is 16.30:1.",
      },
      {
        name: "Muted",
        token: "--muted",
        lightHex: "#EEF2F6",
        darkHex: "#163044",
        lightHsl: "210 31% 95%",
        darkHsl: "206 51% 18%",
        contrast: "ink-100 and the dark hover / tooltip surface. Tooltips use #163044.",
      },
      {
        name: "Promo wash",
        token: "--promo",
        lightHex: "#F2FDF7",
        darkHex: "#06131D",
        lightHsl: "147 73% 97%",
        darkHsl: "206 66% 7%",
        contrast: "Light gradient #F2FDF7 → #E1F8EC → #CEF3E0. Dark gradient #06131D → #0A2428 → #082F21. #0B1B2B on #F2FDF7 is 16.73:1.",
      },
      {
        name: "Map grid",
        token: "--map",
        lightHex: "#F7F9FB",
        darkHex: "#0A1928",
        lightHsl: "210 33% 98%",
        darkHsl: "210 15% 10%",
        contrast: ".map-grid canvas. Dot color #D5DEE8 in light mode and rgba(148, 198, 228, 0.28) in dark mode.",
      },
    ],
  },
  {
    id: "text",
    title: "Text & Ink",
    swatches: [
      {
        name: "Ink",
        token: "--foreground",
        lightHex: "#07111F",
        darkHex: "#F4F8FC",
        lightHsl: "215 63% 7%",
        darkHsl: "210 57% 97%",
        contrast: "ink-950 on white is 18.94:1. Dark body text #F4F8FC on #07111C is 17.79:1.",
      },
      {
        name: "Heading",
        token: "--heading",
        lightHex: "#122033",
        darkHex: "#E7EEF6",
        lightHsl: "215 48% 14%",
        darkHsl: "212 45% 94%",
        contrast: "ink-900 on white is 16.40:1. Dark ink-900 remap is #E7EEF6.",
      },
      {
        name: "Body",
        token: "--body",
        lightHex: "#24384C",
        darkHex: "#B5C6D8",
        lightHsl: "210 36% 22%",
        darkHsl: "211 31% 78%",
        contrast: "ink-700 on white is 12.03:1. #B5C6D8 on #07111C is 10.88:1 (AA).",
      },
      {
        name: "Muted text",
        token: "--muted-foreground",
        lightHex: "#3E5166",
        darkHex: "#7E97B0",
        lightHsl: "212 24% 32%",
        darkHsl: "210 24% 59%",
        contrast: "ink-500 on white is 8.16:1. #7E97B0 on #07111C is 6.28:1 and on #112236 is 5.31:1 (AA).",
      },
      {
        name: "Brand text",
        token: "--primary",
        lightHex: "#15803D",
        darkHex: "#34D399",
        lightHsl: "142 72% 29%",
        darkHsl: "158 64% 52%",
        contrast: "text-pine and .kicker. Dark mode remaps both to #34D399. Eyebrow on the banner uses #6EE7B7 (12.46:1 on #07111C).",
      },
      {
        name: "Meta",
        token: "--meta",
        lightHex: "#5C6B7A",
        darkHex: "#94A8B8",
        lightHsl: "210 14% 42%",
        darkHsl: "207 20% 65%",
        contrast: "Struck price .pro-was. #5C6B7A on white is 5.47:1 (AA). #94A8B8 on #07111C is 7.73:1. Do not use #94A8B8 on white (2.46:1).",
      },
    ],
  },
  {
    id: "borders",
    title: "Borders & Rings",
    swatches: [
      {
        name: "Line",
        token: "--border",
        lightHex: "#E2E8EF",
        darkHex: "#94C6E4",
        lightHsl: "212 29% 91%",
        darkHsl: "203 60% 74%",
        contrast: "Border, not a text color. Dark borders are rgba(148, 198, 228, 0.14), which is #94C6E4 at 14% alpha.",
      },
      {
        name: "Focus ring",
        token: "--ring",
        lightHex: "#07111F",
        darkHex: "#34D399",
        lightHsl: "215 63% 7%",
        darkHsl: "158 64% 52%",
        contrast: ":focus-visible is a 2px outline, offset 3px. Light #07111F on white is 18.94:1. Dark #34D399 on #07111C is 9.88:1.",
      },
      {
        name: "Field focus",
        token: "--input",
        lightHex: "#0E7C4F",
        darkHex: "#34D399",
        lightHsl: "155 80% 27%",
        darkHsl: "158 64% 52%",
        contrast: "White on #0E7C4F is 5.23:1 (AA). .field:focus uses this border in light mode and #34D399 in dark mode.",
      },
      {
        name: "Promo edge",
        token: "--promo-border",
        lightHex: "#A7F3D0",
        darkHex: "#34D399",
        lightHsl: "152 49% 80%",
        darkHsl: "158 64% 52%",
        contrast: "Holiday card border #A7F3D0. Dark promo cards use rgba(52, 211, 153, 0.32). The edge is decorative, not a text color.",
      },
    ],
  },
];

export const TYPE_SCALE = [
  {
    id: "display",
    name: "Display / H1",
    sample: "Trusted Runtime Truth",
    accent: "for Agentic IT",
    className: "text-4xl font-semibold leading-[1.12] tracking-tight text-ink-950 sm:text-5xl lg:text-[3.25rem]",
    spec: [
      "Plus Jakarta Sans 600",
      "2.25rem → 3rem → 3.25rem",
      "line-height 1.12 · tracking -0.025em",
      "text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold leading-[1.12] tracking-tight",
    ],
  },
  {
    id: "h2",
    name: "Section H2",
    sample: "Three pillars for every IT action",
    className: "text-[1.875rem] font-semibold leading-tight tracking-tight text-ink-950 sm:text-4xl",
    spec: [
      "Plus Jakarta Sans 600",
      "1.875rem, 2.25rem from 640px",
      "line-height 1.25 · tracking -0.025em",
      "text-[1.875rem] sm:text-4xl font-semibold leading-tight tracking-tight",
    ],
  },
  {
    id: "h3",
    name: "Card H3",
    sample: "Discover with Authority",
    className: "text-xl font-semibold tracking-tight text-ink-950",
    spec: [
      "Plus Jakarta Sans 600",
      "1.25rem / 1.75rem",
      "tracking -0.025em",
      "text-xl font-semibold tracking-tight",
    ],
  },
  {
    id: "lead",
    name: "Lead Body",
    sample: "Virima Discovery, CMDB, ViVID™ Service Mapping, and ITAM are included in both tiers.",
    className: "text-lg leading-relaxed text-ink-700",
    spec: ["Plus Jakarta Sans 400", "1.125rem", "line-height 1.625", "text-lg leading-relaxed text-ink-700"],
  },
  {
    id: "body",
    name: "Body",
    sample: "Track where every attribute originated, catch stale records before they compound, and let Virima resolve source conflicts.",
    className: "text-base leading-relaxed text-ink-700",
    spec: [
      "Plus Jakarta Sans 400",
      "1rem · line-height 1.625",
      "Below 768px, .text-sm copy is raised to 1rem",
      "text-base leading-relaxed text-ink-700",
    ],
  },
  {
    id: "eyebrow",
    name: "Eyebrow / Badge",
    sample: "Business Pro Edition",
    kicker: true,
    spec: [
      "IBM Plex Mono 500",
      "11px · uppercase · tracking 0.16em",
      "Below 768px: 0.875rem and tracking 0.08em",
      "font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-pine",
    ],
  },
  {
    id: "price",
    name: "Pricing Numeral",
    sample: "$395",
    suffix: "/mo",
    className: "text-5xl font-semibold tracking-tight text-ink-950",
    spec: [
      "Plus Jakarta Sans 600",
      "3rem · tracking -0.025em",
      "Banner .pro-price is 2.6rem / 800, 3.15rem from 1024px",
      "text-5xl font-semibold tracking-tight",
    ],
  },
  {
    id: "caption",
    name: "Caption / Meta",
    sample: "EMA Analyst Research",
    className: "text-xs font-medium text-ink-500",
    spec: [
      "Plus Jakarta Sans 500",
      "0.75rem, raised to 0.875rem below 768px",
      "line-height 1.45 on small screens",
      "text-xs font-medium text-ink-500",
    ],
  },
] as const;

export const RADII = [
  { name: "Control lg", value: "0.5rem", tw: "rounded-lg", note: "Mobile subnav rows" },
  { name: "Field", value: "0.75rem", tw: "rounded-xl", note: ".field and nav rows" },
  { name: "Logo plate", value: "0.85rem", tw: "logo-plate", note: "Dark mode frosted plate" },
  { name: "Card", value: "1rem", tw: "rounded-2xl", note: ".card and menus" },
  { name: "Pricing", value: "1.5rem", tw: "rounded-3xl", note: "Highlighted plan" },
  { name: "Pill", value: "9999px", tw: "rounded-full", note: "Buttons, badges, chips" },
] as const;

export const SHADOWS = [
  {
    name: "Card, light",
    value: "0 1px 2px rgba(7, 17, 31, 0.04), 0 10px 28px rgba(7, 17, 31, 0.05)",
    note: "shadow-card",
  },
  {
    name: "Card, dark",
    value: "0 1px 0 rgba(148, 198, 228, 0.05), 0 16px 36px rgba(0, 0, 0, 0.32)",
    note: ".dark .card, .dark .shadow-card",
  },
  {
    name: "Emerald hover, light",
    value: "inset 0 1px 0 rgba(187, 247, 208, 0.95), 0 16px 34px rgba(6, 78, 59, 0.13), 0 2px 6px rgba(7, 17, 31, 0.04)",
    note: ".rise-card:hover",
  },
  {
    name: "Emerald hover, dark",
    value: "0 0 0 1px rgba(16, 185, 129, 0.22), 0 16px 34px rgba(16, 185, 129, 0.18)",
    note: ".dark .rise-card:hover",
  },
] as const;

export const BREAKPOINTS = [
  { name: "sm", value: "640px", note: "Tailwind default. Banner type steps up." },
  { name: "md", value: "768px", note: "Type floor ends at 767px." },
  { name: "lg", value: "1024px", note: "Banner becomes a two-column offer." },
  { name: "xl", value: "1280px", note: "Desktop nav replaces the drawer." },
  { name: "2xl", value: "1536px", note: "Tailwind default. No custom screen." },
  { name: "Container", value: "80rem", note: "max-w-7xl with px-4 (1rem)." },
] as const;

export const PRIMITIVES = [
  { pattern: "Primary emerald button", primitive: "Button", source: ".btn-primary" },
  { pattern: "Dark / navy button", primitive: "Button variant dark", source: ".btn-dark" },
  { pattern: "Secondary outline", primitive: "Button variant outline", source: ".btn-line" },
  { pattern: "Ghost / utility link", primitive: "Button variant ghost", source: "Utility bar text button" },
  { pattern: "Disabled", primitive: "Button disabled", source: ".btn:disabled at opacity 0.45" },
  { pattern: "Eyebrow, gold, and savings pills", primitive: "Badge", source: ".pro-live, .pro-gold, .pro-save, .kicker" },
  { pattern: "Feature, TRT, and KPI cards", primitive: "Card", source: ".card, .rise-card" },
  { pattern: "8-item desktop nav", primitive: "NavigationMenu", source: "Header desktop menu" },
  { pattern: "Mobile navigation", primitive: "Sheet", source: "#mobile-nav drawer" },
  { pattern: "Business Pro banner", primitive: "Collapsible", source: ".offer-fold" },
  { pattern: "Preview / code switch", primitive: "Tabs", source: "This hub" },
  { pattern: "Plan comparison", primitive: "Table", source: "Pricing comparison" },
  { pattern: "Connector search", primitive: "Input", source: ".field" },
  { pattern: "Theme control", primitive: "Switch", source: "ThemeToggle" },
  { pattern: "Comparison tips", primitive: "Tooltip", source: "InfoTip" },
  { pattern: "Section rules", primitive: "Separator", source: "border-line dividers" },
] as const;
