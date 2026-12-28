export type RelType =
  | "uses"
  | "installed"
  | "exchanges"
  | "etl"
  | "replicate"
  | "runsOn"
  | "connected"
  | "securedBy"
  | "allocated"
  | "configure"
  | "contains";

export type StatusKind = "alert" | "pending" | "completed" | "vuln";

export type NodeType = "svc" | "stack" | "ci" | "mssql" | "ec2" | "cloud" | "sg" | "host" | "hub" | "more";

export type CiNode = {
  id: string;
  x: number;
  y: number;
  t: NodeType;
  label: string;
  badges?: StatusKind[];
  hot?: boolean;
};

export type CiEdge = {
  from: string;
  to: string;
  rel: RelType;
  label?: string;
};

export const VIEW = { w: 2000, h: 1340 } as const;

export const RELS: { id: RelType; label: string; color: string }[] = [
  { id: "uses", label: "Uses", color: "#B79CE8" },
  { id: "installed", label: "Installed On", color: "#E8772E" },
  { id: "exchanges", label: "Exchanges", color: "#2F7D32" },
  { id: "etl", label: "ETL To", color: "#E23B2E" },
  { id: "replicate", label: "Replicate", color: "#2456A6" },
  { id: "runsOn", label: "Runs On", color: "#56C2E8" },
  { id: "connected", label: "Connected To", color: "#2F73B8" },
  { id: "securedBy", label: "Secured By", color: "#5BB85B" },
  { id: "allocated", label: "Allocated To", color: "#A9863F" },
  { id: "configure", label: "Configure", color: "#56C7B0" },
  { id: "contains", label: "Contains", color: "#5B4E97" },
];

export const STATUSES: { id: StatusKind; label: string }[] = [
  { id: "alert", label: "Open incident/Alert" },
  { id: "pending", label: "Pending change" },
  { id: "completed", label: "Completed change" },
  { id: "vuln", label: "Vulnerability" },
];

export const REL_COLOR = Object.fromEntries(RELS.map((item) => [item.id, item.color])) as Record<RelType, string>;

export const NODE_SIZE: Record<NodeType, number> = {
  svc: 32,
  stack: 28,
  ci: 25,
  mssql: 27,
  ec2: 24,
  cloud: 22,
  sg: 21,
  host: 22,
  hub: 23,
  more: 24,
};

export const NODE_KIND: Record<NodeType, string> = {
  svc: "Business service",
  stack: "Application",
  ci: "Windows server",
  mssql: "SQL Server",
  ec2: "AWS EC2 instance",
  cloud: "AWS cloud resource",
  sg: "AWS security group",
  host: "Linux host",
  hub: "AWS network hub",
  more: "Collapsed group",
};

export const NODES: CiNode[] = [
  { id: "cl", x: 114, y: 480, t: "svc", label: "Consumer Lending", badges: ["alert", "vuln"] },
  { id: "lp", x: 404, y: 250, t: "stack", label: "LaserPro Workstation Components" },
  { id: "dp", x: 404, y: 735, t: "stack", label: "DecisionPro 22.2" },
  { id: "wf", x: 715, y: 188, t: "ci", label: "WINTERFELL", badges: ["alert"] },
  { id: "eps", x: 715, y: 345, t: "ci", label: "eps-d02", badges: ["alert", "completed"] },
  { id: "nec", x: 1020, y: 150, t: "ci", label: "VPOINTNECMDQC01", badges: ["vuln"] },
  { id: "sql", x: 1020, y: 345, t: "ci", label: "SQL11", badges: ["pending"], hot: true },
  { id: "s6", x: 1353, y: 70, t: "ci", label: "VPOINTSQL6" },
  { id: "s3", x: 1353, y: 140, t: "ci", label: "VPOINTSQL3" },
  { id: "srv", x: 1375, y: 214, t: "mssql", label: "SQL11 @ 10.14.6.159" },
  { id: "s8", x: 1353, y: 288, t: "ci", label: "VPOINTSQL8" },
  { id: "s4", x: 1353, y: 356, t: "ci", label: "VPOINTSQL4" },
  { id: "s2", x: 1353, y: 424, t: "ci", label: "VPOINTSQL2" },
  { id: "s1", x: 1353, y: 492, t: "ci", label: "VPOINTSQL1" },
  { id: "s9", x: 1353, y: 560, t: "ci", label: "VPOINTSQL9" },
  { id: "s5", x: 1353, y: 628, t: "ci", label: "VPOINTSQL5", badges: ["alert"] },
  { id: "p2p", x: 1353, y: 700, t: "ci", label: "P2PVEDDB01" },
  { id: "dc", x: 1701, y: 330, t: "ci", label: "SQLDATACAP01" },
  { id: "plus", x: 1875, y: 330, t: "more", label: "+2" },
  { id: "rep", x: 1701, y: 590, t: "ci", label: "VPOINTREP01" },
  { id: "ec1", x: 447, y: 890, t: "ci", label: "EC2AMAZ-80II02C" },
  { id: "ia1", x: 802, y: 890, t: "ec2", label: "i-03b8530b18f22c3f7" },
  { id: "tx1", x: 1150, y: 822, t: "host", label: "ip-10-0-0-6" },
  { id: "vp1", x: 1150, y: 952, t: "cloud", label: "vpc-083f29ca4e5d5a9b8" },
  { id: "sgA", x: 918, y: 1018, t: "sg", label: "sg-00019b8107dacd685" },
  { id: "i1b", x: 1498, y: 822, t: "ec2", label: "i-01e376825e7f6ecd4" },
  { id: "sgB", x: 1846, y: 822, t: "sg", label: "sg-0093f28ecfa85b8f6" },
  { id: "nat", x: 1498, y: 952, t: "hub", label: "nat-035e4607b297b850c" },
  { id: "ec2", x: 447, y: 1150, t: "ci", label: "EC2AMAZ-K9C7QP6" },
  { id: "ia2", x: 802, y: 1150, t: "ec2", label: "i-00be4bdff622ab2bb" },
  { id: "tx2", x: 1150, y: 1082, t: "host", label: "ip-10-97-189-53" },
  { id: "vp2", x: 1150, y: 1212, t: "cloud", label: "vpc-b2327dc9" },
  { id: "sgC", x: 918, y: 1278, t: "sg", label: "sg-04597621cab093788" },
  { id: "i2b", x: 1498, y: 1082, t: "ec2", label: "i-013c752a3a1751447" },
  { id: "sgD", x: 1846, y: 1082, t: "sg", label: "sg-0e5770bd1b34990f6" },
  { id: "iap", x: 1498, y: 1212, t: "hub", label: "IntApp" },
  { id: "sgE", x: 1846, y: 1185, t: "sg", label: "sg-085c7a210caa4227e" },
  { id: "arn", x: 1846, y: 1275, t: "cloud", label: "arn:aws:elasticloadbalancing:us-east-…" },
];

export const EDGES: CiEdge[] = [
  { from: "cl", to: "lp", rel: "uses" },
  { from: "cl", to: "dp", rel: "uses" },
  { from: "lp", to: "wf", rel: "installed" },
  { from: "lp", to: "eps", rel: "installed" },
  { from: "wf", to: "nec", rel: "exchanges" },
  { from: "eps", to: "sql", rel: "exchanges" },
  { from: "sql", to: "s6", rel: "etl" },
  { from: "sql", to: "s3", rel: "etl" },
  { from: "sql", to: "srv", rel: "runsOn" },
  { from: "sql", to: "s8", rel: "etl" },
  { from: "sql", to: "s4", rel: "etl" },
  { from: "sql", to: "s2", rel: "etl" },
  { from: "sql", to: "s1", rel: "etl" },
  { from: "sql", to: "s9", rel: "etl" },
  { from: "sql", to: "s5", rel: "etl" },
  { from: "sql", to: "p2p", rel: "allocated", label: "213→537" },
  { from: "s6", to: "dc", rel: "replicate" },
  { from: "s3", to: "dc", rel: "replicate" },
  { from: "s8", to: "dc", rel: "replicate" },
  { from: "s4", to: "dc", rel: "replicate" },
  { from: "s2", to: "dc", rel: "replicate" },
  { from: "srv", to: "dc", rel: "connected" },
  { from: "s1", to: "dc", rel: "connected" },
  { from: "s9", to: "dc", rel: "connected" },
  { from: "s5", to: "dc", rel: "connected" },
  { from: "s4", to: "rep", rel: "connected" },
  { from: "s2", to: "rep", rel: "connected" },
  { from: "s9", to: "rep", rel: "connected" },
  { from: "s5", to: "rep", rel: "connected" },
  { from: "p2p", to: "rep", rel: "connected" },
  { from: "dc", to: "plus", rel: "etl" },
  { from: "dp", to: "ec1", rel: "installed" },
  { from: "ec1", to: "ia1", rel: "runsOn" },
  { from: "ia1", to: "tx1", rel: "allocated" },
  { from: "ia1", to: "vp1", rel: "configure" },
  { from: "ia1", to: "sgA", rel: "securedBy" },
  { from: "tx1", to: "i1b", rel: "runsOn" },
  { from: "i1b", to: "sgB", rel: "securedBy" },
  { from: "i1b", to: "nat", rel: "contains" },
  { from: "nat", to: "vp1", rel: "contains" },
  { from: "dp", to: "ec2", rel: "installed" },
  { from: "ec2", to: "ia2", rel: "allocated" },
  { from: "ia2", to: "tx2", rel: "allocated" },
  { from: "ia2", to: "vp2", rel: "configure" },
  { from: "ia2", to: "sgC", rel: "securedBy" },
  { from: "tx2", to: "i2b", rel: "runsOn" },
  { from: "i2b", to: "sgD", rel: "securedBy" },
  { from: "i2b", to: "iap", rel: "contains" },
  { from: "iap", to: "vp2", rel: "contains" },
  { from: "iap", to: "sgE", rel: "securedBy" },
  { from: "iap", to: "arn", rel: "contains" },
];

export const NODE_MAP = Object.fromEntries(NODES.map((node) => [node.id, node])) as Record<string, CiNode>;

export const NODE_INDEX = Object.fromEntries(NODES.map((node, index) => [node.id, index])) as Record<string, number>;

export function displayLabel(node: CiNode) {
  if (node.t === "more") return "+2";
  return node.label.length > 26 ? `${node.label.slice(0, 25)}…` : node.label;
}

export function nodeKind(node: CiNode) {
  if (node.t === "cloud" && node.label.startsWith("vpc-")) return "AWS VPC";
  if (node.t === "cloud" && node.label.startsWith("arn:")) return "AWS Elastic Load Balancer";
  if (node.id === "lp") return "Workstation components";
  if (node.id === "iap") return "Application network hub";
  if (node.id === "nat") return "AWS NAT gateway";
  return NODE_KIND[node.t];
}

export function nodeHasStatus(node: CiNode, status: StatusKind) {
  return Boolean(node.badges?.includes(status));
}

export type LaidEdge = {
  from: CiNode;
  to: CiNode;
  rel: RelType;
  label?: string;
  color: string;
  index: number;
  c1: { x: number; y: number };
  c2: { x: number; y: number };
  end: { x: number; y: number };
  ang: number;
  mid: { x: number; y: number };
  d: string;
};

function cubicPoint(
  t: number,
  a: { x: number; y: number },
  c1: { x: number; y: number },
  c2: { x: number; y: number },
  b: { x: number; y: number },
) {
  const u = 1 - t;
  return {
    x: u * u * u * a.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * b.x,
    y: u * u * u * a.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * b.y,
  };
}

export function layoutEdges(): LaidEdge[] {
  return EDGES.map((edge, index) => {
    const from = NODE_MAP[edge.from];
    const to = NODE_MAP[edge.to];
    const dx = to.x - from.x;
    const pull = Math.max(70, 0.55 * Math.abs(dx));
    const c1 = { x: from.x + pull, y: from.y };
    const c2 = { x: to.x - pull, y: to.y };
    let mx = to.x - c2.x;
    let my = to.y - c2.y;
    const len = Math.hypot(mx, my) || 1;
    mx /= len;
    my /= len;
    const inset = (NODE_SIZE[to.t] || 24) + 7;
    const end = { x: to.x - mx * inset, y: to.y - my * inset };
    const ang = (180 * Math.atan2(end.y - c2.y, end.x - c2.x)) / Math.PI;
    const mid = cubicPoint(0.5, from, c1, c2, end);
    return {
      from,
      to,
      rel: edge.rel,
      label: edge.label,
      color: REL_COLOR[edge.rel],
      index,
      c1,
      c2,
      end,
      ang,
      mid,
      d: `M${from.x},${from.y} C${c1.x},${c1.y} ${c2.x},${c2.y} ${end.x},${end.y}`,
    };
  });
}

export const LAID_EDGES = layoutEdges();

export function pointOnEdge(edge: LaidEdge, t: number) {
  return cubicPoint(t, edge.from, edge.c1, edge.c2, edge.end);
}

export function edgeKey(edge: { from: string | CiNode; to: string | CiNode; rel: RelType }) {
  const from = typeof edge.from === "string" ? edge.from : edge.from.id;
  const to = typeof edge.to === "string" ? edge.to : edge.to.id;
  return `${from}-${to}-${edge.rel}`;
}

export function neighborsOf(id: string) {
  const upstream = EDGES.filter((edge) => edge.to === id).map((edge) => ({
    node: NODE_MAP[edge.from],
    rel: edge.rel,
    label: edge.label,
  }));
  const downstream = EDGES.filter((edge) => edge.from === id).map((edge) => ({
    node: NODE_MAP[edge.to],
    rel: edge.rel,
    label: edge.label,
  }));
  return { upstream, downstream };
}

export function relatedToFilter(
  filter: { kind: "status"; id: StatusKind } | { kind: "rel"; id: RelType },
): { nodes: Set<string>; edges: Set<string> } {
  const nodes = new Set<string>();
  const edges = new Set<string>();
  if (filter.kind === "status") {
    for (const node of NODES) {
      if (nodeHasStatus(node, filter.id)) nodes.add(node.id);
    }
    for (const edge of EDGES) {
      if (nodes.has(edge.from) || nodes.has(edge.to)) edges.add(edgeKey(edge));
    }
    return { nodes, edges };
  }
  for (const edge of EDGES) {
    if (edge.rel === filter.id) {
      edges.add(edgeKey(edge));
      nodes.add(edge.from);
      nodes.add(edge.to);
    }
  }
  return { nodes, edges };
}

export const MAP_ARIA =
  "Service map of Consumer Lending: 37 configuration items and 51 relationships, from the business service through its applications to SQL Server databases and two AWS EC2 environments. Status: 4 open incidents or alerts, 1 pending change, 1 completed change, 2 vulnerabilities.";
