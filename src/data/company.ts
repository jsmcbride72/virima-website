export const LEADERS = [
  { name: "Palaniswamy “Raj” Rajan", role: "Chairman and CEO" },
  { name: "Mike Bombard", role: "Chief Operating Officer" },
  { name: "SreeRam Royyala", role: "Chief Technology Officer" },
  { name: "Salil Kulkarni", role: "Chief Strategy and Information Officer" },
  { name: "John C. Lee", role: "Chief Financial Officer" },
];

export const OFFICES = [
  {
    name: "United States headquarters",
    lines: ["6055 Southard Tr", "Cumming, GA 30040"],
  },
  {
    name: "Development center",
    lines: ["No. 4, 17th Cross Road, Siddanna Layout", "Banashankari Stage II, Bengaluru 560070, India"],
  },
];

export const TECH_PARTNERS = [
  { name: "Ivanti", note: "Technology Alliance Focus Excellence Award, 2023 and 2024. Covers Ivanti and Cherwell ITSM." },
  { name: "Halo", note: "Customers can purchase Virima through Halo and Halo partners." },
  { name: "TeamDynamix", note: "No-code bi-directional sync." },
  { name: "Xurrent", note: "Formerly 4me. Solution brief tied to Sera AI." },
  { name: "Jira Service Management", note: "With T4S. Syncs into JSM Assets." },
  { name: "Hornbill", note: "Bi-directional ITSM connector." },
];

export const SOLUTION_PARTNERS: { name: string; region: string; note?: string }[] = [
  { name: "Flycast Partners", region: "North America" },
  { name: "FMX Solutions", region: "North America" },
  { name: "Kifinti", region: "North America" },
  { name: "OBETEC", region: "North America" },
  { name: "Obelisk Technology", region: "North America" },
  { name: "Presidio", region: "North America" },
  { name: "SHI International", region: "North America" },
  { name: "StrataCom", region: "North America" },
  { name: "Liquid PC", region: "North America", note: "Distributor" },
  { name: "QBS Software", region: "Global", note: "Distributor" },
  { name: "StreamLine Partners", region: "Australia and New Zealand", note: "MSP" },
  { name: "Service Dynamics", region: "Australia and New Zealand" },
  { name: "Timeware", region: "Europe" },
  { name: "Kompaneers", region: "Europe" },
  { name: "SolvIT Networks", region: "Europe" },
  { name: "Adaptive Dynamics", region: "Africa and Middle East" },
  { name: "Blue Turtle", region: "Africa" },
  { name: "Process Panda", region: "Australia, United Kingdom, and North America", note: "Halo reseller" },
];

/**
 * Customer and partner marks in public/assets/logos.
 * `height` is the optical cap, in pixels.
 * The Bancorp and Corient SVGs use the official reversed wordmark paths,
 * with the white fill set to the positive ink so they read on this light band.
 */
export const LOGO_WALL: { name: string; src: string; height: number }[] = [
  { name: "The Bancorp", src: "/assets/logos/the-bancorp.svg", height: 34 },
  { name: "Hexagon", src: "/assets/logos/hexagon.svg", height: 40 },
  { name: "Corient", src: "/assets/logos/corient.svg", height: 28 },
  { name: "County of Los Angeles", src: "/assets/logos/county-of-los-angeles.png", height: 76 },
  { name: "Greif", src: "/assets/logos/greif.svg", height: 32 },
  { name: "National General", src: "/assets/logos/national-general.png", height: 70 },
  { name: "Stifel", src: "/assets/logos/stifel.svg", height: 38 },
  { name: "StreamLine Partners", src: "/assets/logos/streamline-partners.png", height: 54 },
];

export const WHY = [
  {
    title: "Discovered truth, not stale records",
    body: "Discovery is the feed. Authority rules decide which source wins. The history stays.",
  },
  {
    title: "Mapped dependencies, not blind spots",
    body: "ViVID hangs infrastructure under a service a person can name, and refreshes it when the next scan lands.",
  },
  {
    title: "An open trust layer, not platform lock-in",
    body: "The same blast radius is available to ServiceNow, Jira, Ivanti, Halo, Xurrent, Hornbill, and TeamDynamix.",
  },
];
