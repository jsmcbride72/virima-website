import { VirimaIcon, type IconName } from "./icons";

export type GlyphName =
  | "radar"
  | "cloud"
  | "laptop"
  | "server"
  | "network"
  | "database"
  | "cpu"
  | "layers"
  | "activity"
  | "shield"
  | "users"
  | "git"
  | "clipboard"
  | "key"
  | "refresh"
  | "boxes"
  | "workflow"
  | "map"
  | "archive"
  | "building"
  | "link"
  | "badge";

const GLYPH_TO_ICON: Record<GlyphName, IconName> = {
  radar: "radar",
  cloud: "cloud",
  laptop: "laptop",
  server: "server",
  network: "network",
  database: "database",
  cpu: "cpu",
  layers: "layers",
  activity: "activity",
  shield: "shield",
  users: "users",
  git: "git-branch",
  clipboard: "audit",
  key: "key",
  refresh: "refresh",
  boxes: "boxes",
  workflow: "workflow",
  map: "map",
  archive: "archive",
  building: "building",
  link: "cable",
  badge: "badge-check",
};

export function Glyph({ name, className = "h-5 w-5" }: { name: GlyphName; className?: string }) {
  return <VirimaIcon name={GLYPH_TO_ICON[name]} size="md" className={className} />;
}
