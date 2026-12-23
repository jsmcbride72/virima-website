export const VISUALS = {
  runtime: {
    src: "/images/visuals/runtime-truth-3d.jpg",
    video: "/videos/visuals/runtime-truth-3d.mp4",
    width: 1280,
    height: 720,
    alt: "Frosted glass prism hovering over a navy and white infrastructure lattice joined by emerald links.",
  },
  discovery: {
    src: "/images/visuals/discovery-3d.jpg",
    video: "/videos/visuals/discovery-3d.mp4",
    width: 1152,
    height: 864,
    alt: "Three discovery tiers — cloud, servers, and workstations — swept by an emerald radar scan.",
  },
  vivid: {
    src: "/images/visuals/vivid-topology-3d.jpg",
    video: "/videos/visuals/vivid-topology-3d.mp4",
    width: 1152,
    height: 864,
    alt: "Glass application panels floating over a navy core, ringed by an amber blast-radius ripple.",
  },
  integrations: {
    src: "/images/visuals/integrations-hub-3d.jpg",
    video: "/videos/visuals/integrations-hub-3d.mp4",
    width: 1280,
    height: 720,
    alt: "A navy hub with an emerald core, bridged to six white tiles.",
  },
  security: {
    src: "/images/visuals/security-nvd-3d.jpg",
    video: "/videos/visuals/security-nvd-3d.mp4",
    width: 1152,
    height: 864,
    alt: "A frosted glass shield over a configuration grid, with one coral node isolated from the rest.",
  },
  cta: {
    src: "/images/visuals/cta-backdrop-3d.jpg",
    video: "/videos/visuals/cta-backdrop-3d.mp4",
    width: 1280,
    height: 720,
    alt: "Dark navy field with angled glass planes and glowing emerald lines.",
  },
} as const;

export const HOME_LOOPS = {
  stack: {
    src: "/images/visuals/stack-datacenter-poster.jpg",
    video: "/videos/visuals/stack-datacenter.mp4",
    width: 1280,
    height: 720,
    alt: "A blue-lit data center aisle of server racks, showing the infrastructure Virima maps into trusted runtime truth.",
  },
  teams: {
    src: "/images/visuals/teams-operators-poster.jpg",
    video: "/videos/visuals/teams-operators.mp4",
    width: 1280,
    height: 720,
    alt: "IT operators watching live infrastructure dashboards in a dim operations room.",
  },
  agentic: {
    src: "/images/visuals/agentic-web-poster.jpg",
    video: "/videos/visuals/agentic-web.mp4",
    width: 1280,
    height: 720,
    alt: "A glowing cyan network forming a connected intelligence field for agentic IT.",
  },
} as const;

export const MTTR_HERO = {
  src: "/images/visuals/virima-mttr-hero-poster.jpg",
  video: "/videos/visuals/virima-mttr-hero.mp4",
  width: 1280,
  height: 720,
  alt: "Operator at a workstation as a checkout is blocked by a payment gateway outage, showing why runtime truth shortens mean time to repair.",
} as const;

export type VisualAsset = (typeof VISUALS)[keyof typeof VISUALS];
