export type RelType =
  | "uses"
  | "installedOn"
  | "exchanges"
  | "etlTo"
  | "replicate"
  | "runsOn"
  | "connectedTo"
  | "securedBy"
  | "allocatedTo"
  | "configure"
  | "contains";

export type StatusKind = "incident" | "pending" | "completed" | "vuln";

export type IconKind =
  | "service"
  | "workstation"
  | "app"
  | "server"
  | "sql"
  | "db"
  | "ec2host"
  | "ec2"
  | "ip"
  | "vpc"
  | "nat"
  | "sg"
  | "elb"
  | "cluster";

export type CiNode = {
  id: string;
  label: string;
  short: string;
  kind: string;
  host: string;
  environment: string;
  icon: IconKind;
  x: number;
  y: number;
  incident?: boolean;
  pendingChange?: boolean;
  completedChange?: boolean;
  vuln?: boolean;
};

export type CiEdge = {
  from: string;
  to: string;
  rel: RelType;
};

export const RELS: { id: RelType; label: string; color: string }[] = [
  { id: "uses", label: "Uses", color: "#A78BFA" },
  { id: "installedOn", label: "Installed On", color: "#F59E0B" },
  { id: "exchanges", label: "Exchanges", color: "#22C55E" },
  { id: "etlTo", label: "ETL To", color: "#EF4444" },
  { id: "replicate", label: "Replicate", color: "#1D4ED8" },
  { id: "runsOn", label: "Runs On", color: "#38BDF8" },
  { id: "connectedTo", label: "Connected To", color: "#2563EB" },
  { id: "securedBy", label: "Secured By", color: "#16A34A" },
  { id: "allocatedTo", label: "Allocated To", color: "#B45309" },
  { id: "configure", label: "Configure", color: "#14B8A6" },
  { id: "contains", label: "Contains", color: "#7C3AED" },
];

export const STATUSES: { id: StatusKind; label: string }[] = [
  { id: "incident", label: "Open incident/Alert" },
  { id: "pending", label: "Pending change" },
  { id: "completed", label: "Completed change" },
  { id: "vuln", label: "Vulnerability" },
];

export const REL_COLOR = Object.fromEntries(RELS.map((item) => [item.id, item.color])) as Record<RelType, string>;

export const NODES: CiNode[] = [
  {
    id: "lending",
    label: "Consumer Lending",
    short: "Consumer Lending",
    kind: "Business service",
    host: "lending.virima.sample",
    environment: "Production",
    icon: "service",
    x: 62,
    y: 268,
    incident: true,
  },
  {
    id: "laserpro",
    label: "LaserPro Workstation Comp...",
    short: "LaserPro Workstation Comp...",
    kind: "Workstation",
    host: "LASERPRO-WS",
    environment: "Branch operations",
    icon: "workstation",
    x: 168,
    y: 168,
  },
  {
    id: "decisionpro",
    label: "DecisionPro 22.2",
    short: "DecisionPro 22.2",
    kind: "Application",
    host: "decisionpro.lending",
    environment: "Production",
    icon: "app",
    x: 168,
    y: 392,
  },
  {
    id: "winterfell",
    label: "WINTERFELL",
    short: "WINTERFELL",
    kind: "Windows server",
    host: "WINTERFELL",
    environment: "On-prem production",
    icon: "server",
    x: 268,
    y: 128,
    incident: true,
    pendingChange: true,
    completedChange: true,
    vuln: true,
  },
  {
    id: "epsd02",
    label: "eps-d02",
    short: "eps-d02",
    kind: "Windows server",
    host: "eps-d02",
    environment: "On-prem production",
    icon: "server",
    x: 268,
    y: 228,
    vuln: true,
  },
  {
    id: "necmd",
    label: "VPOINTNECMDGC01",
    short: "VPOINTNECMDGC01",
    kind: "Windows server",
    host: "VPOINTNECMDGC01",
    environment: "On-prem production",
    icon: "server",
    x: 392,
    y: 118,
    incident: true,
    vuln: true,
  },
  {
    id: "sql11",
    label: "SQL11",
    short: "SQL11",
    kind: "SQL Server",
    host: "SQL11",
    environment: "On-prem production",
    icon: "server",
    x: 392,
    y: 228,
    vuln: true,
  },
  {
    id: "sql8",
    label: "VPOINTSQL8",
    short: "VPOINTSQL8",
    kind: "SQL Server",
    host: "VPOINTSQL8",
    environment: "SQL cluster",
    icon: "sql",
    x: 508,
    y: 52,
    incident: true,
    pendingChange: true,
    completedChange: true,
    vuln: true,
  },
  {
    id: "sql3",
    label: "VPOINTSQL3",
    short: "VPOINTSQL3",
    kind: "SQL Server",
    host: "VPOINTSQL3",
    environment: "SQL cluster",
    icon: "sql",
    x: 508,
    y: 102,
    incident: true,
    pendingChange: true,
    completedChange: true,
    vuln: true,
  },
  {
    id: "sql11b",
    label: "SQL11 // 10.16.0.159",
    short: "SQL11 // 10.16.0.159",
    kind: "SQL listener",
    host: "10.16.0.159",
    environment: "SQL cluster",
    icon: "sql",
    x: 508,
    y: 152,
    incident: true,
    pendingChange: true,
    completedChange: true,
    vuln: true,
  },
  {
    id: "sql6",
    label: "VPOINTSQL6",
    short: "VPOINTSQL6",
    kind: "SQL Server",
    host: "VPOINTSQL6",
    environment: "SQL cluster",
    icon: "sql",
    x: 508,
    y: 202,
    incident: true,
    pendingChange: true,
    completedChange: true,
    vuln: true,
  },
  {
    id: "sql4",
    label: "VPOINTSQL4",
    short: "VPOINTSQL4",
    kind: "SQL Server",
    host: "VPOINTSQL4",
    environment: "SQL cluster",
    icon: "sql",
    x: 508,
    y: 252,
    incident: true,
    pendingChange: true,
    completedChange: true,
    vuln: true,
  },
  {
    id: "sql2",
    label: "VPOINTSQL2",
    short: "VPOINTSQL2",
    kind: "SQL Server",
    host: "VPOINTSQL2",
    environment: "SQL cluster",
    icon: "sql",
    x: 508,
    y: 302,
    incident: true,
    pendingChange: true,
    completedChange: true,
    vuln: true,
  },
  {
    id: "sql1",
    label: "VPOINTSQL1",
    short: "VPOINTSQL1",
    kind: "SQL Server",
    host: "VPOINTSQL1",
    environment: "SQL cluster",
    icon: "sql",
    x: 508,
    y: 352,
    incident: true,
    pendingChange: true,
    completedChange: true,
    vuln: true,
  },
  {
    id: "sql5",
    label: "VPOINTSQL5",
    short: "VPOINTSQL5",
    kind: "SQL Server",
    host: "VPOINTSQL5",
    environment: "SQL cluster",
    icon: "sql",
    x: 508,
    y: 402,
    incident: true,
    pendingChange: true,
    completedChange: true,
    vuln: true,
  },
  {
    id: "p2p",
    label: "P2PVEDDB01",
    short: "P2PVEDDB01",
    kind: "Database",
    host: "P2PVEDDB01",
    environment: "SQL cluster",
    icon: "db",
    x: 508,
    y: 452,
  },
  {
    id: "datacap",
    label: "SQLDATACAP01",
    short: "SQLDATACAP01",
    kind: "Windows server",
    host: "SQLDATACAP01",
    environment: "On-prem production",
    icon: "server",
    x: 688,
    y: 152,
    incident: true,
    pendingChange: true,
    completedChange: true,
    vuln: true,
  },
  {
    id: "plus2",
    label: "+2 related SQL CIs",
    short: "+2",
    kind: "Collapsed group",
    host: "SQL cluster",
    environment: "On-prem production",
    icon: "cluster",
    x: 812,
    y: 152,
  },
  {
    id: "rep01",
    label: "VPOINTREP01",
    short: "VPOINTREP01",
    kind: "Windows server",
    host: "VPOINTREP01",
    environment: "On-prem production",
    icon: "server",
    x: 688,
    y: 392,
    incident: true,
    pendingChange: true,
    completedChange: true,
    vuln: true,
  },
  {
    id: "ec2b",
    label: "EC2AMAZ-B0II02C",
    short: "EC2AMAZ-B0II02C",
    kind: "Windows server",
    host: "EC2AMAZ-B0II02C",
    environment: "AWS",
    icon: "server",
    x: 168,
    y: 478,
    incident: true,
    pendingChange: true,
    completedChange: true,
    vuln: true,
  },
  {
    id: "ec2k",
    label: "EC2AMAZ-K9C7QP6",
    short: "EC2AMAZ-K9C7QP6",
    kind: "Windows server",
    host: "EC2AMAZ-K9C7QP6",
    environment: "AWS",
    icon: "server",
    x: 168,
    y: 572,
  },
  {
    id: "i03",
    label: "i-03b8536b18f2213f7",
    short: "i-03b8536b18f2213f7",
    kind: "AWS EC2 instance",
    host: "i-03b8536b18f2213f7",
    environment: "AWS us-east-1",
    icon: "ec2",
    x: 300,
    y: 478,
  },
  {
    id: "sgmid1",
    label: "sg-006f0b6197dacc688",
    short: "sg-006f0b6197dacc688",
    kind: "Security group",
    host: "sg-006f0b6197dacc688",
    environment: "AWS us-east-1",
    icon: "sg",
    x: 300,
    y: 528,
    vuln: true,
  },
  {
    id: "i06",
    label: "i-06be4bdff622a8fbb",
    short: "i-06be4bdff622a8fbb",
    kind: "AWS EC2 instance",
    host: "i-06be4bdff622a8fbb",
    environment: "AWS us-east-1",
    icon: "ec2",
    x: 300,
    y: 572,
  },
  {
    id: "sgmid2",
    label: "sg-04507621cab093788",
    short: "sg-04507621cab093788",
    kind: "Security group",
    host: "sg-04507621cab093788",
    environment: "AWS us-east-1",
    icon: "sg",
    x: 300,
    y: 622,
    vuln: true,
  },
  {
    id: "ip10",
    label: "ip-10-0-0-6",
    short: "ip-10-0-0-6",
    kind: "Private IP",
    host: "10.0.0.6",
    environment: "AWS VPC",
    icon: "ip",
    x: 438,
    y: 468,
  },
  {
    id: "vpc083",
    label: "vpc-083f29ca4e5d5d9b8",
    short: "vpc-083f29ca4e5d5d9b8",
    kind: "AWS VPC",
    host: "vpc-083f29ca4e5d5d9b8",
    environment: "AWS us-east-1",
    icon: "vpc",
    x: 438,
    y: 518,
  },
  {
    id: "ip97",
    label: "ip-10-97-180-53",
    short: "ip-10-97-180-53",
    kind: "Private IP",
    host: "10.97.180.53",
    environment: "AWS VPC",
    icon: "ip",
    x: 438,
    y: 572,
  },
  {
    id: "vpcb",
    label: "vpc-b3327dc9",
    short: "vpc-b3327dc9",
    kind: "AWS VPC",
    host: "vpc-b3327dc9",
    environment: "AWS us-east-1",
    icon: "vpc",
    x: 438,
    y: 622,
  },
  {
    id: "i01c",
    label: "i-01c37682b67f6ec61",
    short: "i-01c37682b67f6ec61",
    kind: "AWS EC2 instance",
    host: "i-01c37682b67f6ec61",
    environment: "AWS us-east-1",
    icon: "ec2",
    x: 578,
    y: 468,
  },
  {
    id: "nat",
    label: "nat-035e5607b397b80dc",
    short: "nat-035e5607b397b80dc",
    kind: "NAT gateway",
    host: "nat-035e5607b397b80dc",
    environment: "AWS us-east-1",
    icon: "nat",
    x: 578,
    y: 518,
  },
  {
    id: "i013",
    label: "i-013c782a344f51447",
    short: "i-013c782a344f51447",
    kind: "AWS EC2 instance",
    host: "i-013c782a344f51447",
    environment: "AWS us-east-1",
    icon: "ec2",
    x: 578,
    y: 572,
  },
  {
    id: "intapp",
    label: "intApp",
    short: "intApp",
    kind: "Application load path",
    host: "intApp",
    environment: "AWS us-east-1",
    icon: "nat",
    x: 578,
    y: 622,
  },
  {
    id: "sg069",
    label: "sg-0693f28ecfa85b8f6",
    short: "sg-0693f28ecfa85b8f6",
    kind: "Security group",
    host: "sg-0693f28ecfa85b8f6",
    environment: "AWS us-east-1",
    icon: "sg",
    x: 718,
    y: 468,
    vuln: true,
  },
  {
    id: "elb1",
    label: "arn:aws:elasticloadbalanc...",
    short: "arn:aws:elasticloadbalanc...",
    kind: "Elastic load balancer",
    host: "arn:aws:elasticloadbalancing:us-east-1",
    environment: "AWS us-east-1",
    icon: "elb",
    x: 718,
    y: 518,
  },
  {
    id: "sg0e5",
    label: "sg-0e5770bdb3499015",
    short: "sg-0e5770bdb3499015",
    kind: "Security group",
    host: "sg-0e5770bdb3499015",
    environment: "AWS us-east-1",
    icon: "sg",
    x: 718,
    y: 572,
    vuln: true,
  },
  {
    id: "sg065",
    label: "sg-065c7a23bcaa4227c",
    short: "sg-065c7a23bcaa4227c",
    kind: "Security group",
    host: "sg-065c7a23bcaa4227c",
    environment: "AWS us-east-1",
    icon: "sg",
    x: 718,
    y: 622,
    vuln: true,
  },
  {
    id: "elb2",
    label: "arn:aws:elasticloadbalanc...",
    short: "arn:aws:elasticloadbalanc...",
    kind: "Elastic load balancer",
    host: "arn:aws:elasticloadbalancing:us-east-1:internal",
    environment: "AWS us-east-1",
    icon: "elb",
    x: 800,
    y: 622,
  },
];

export const EDGES: CiEdge[] = [
  { from: "lending", to: "laserpro", rel: "uses" },
  { from: "lending", to: "decisionpro", rel: "uses" },
  { from: "laserpro", to: "winterfell", rel: "installedOn" },
  { from: "laserpro", to: "epsd02", rel: "installedOn" },
  { from: "winterfell", to: "necmd", rel: "exchanges" },
  { from: "epsd02", to: "sql11", rel: "exchanges" },
  { from: "sql11", to: "sql8", rel: "etlTo" },
  { from: "sql11", to: "sql3", rel: "etlTo" },
  { from: "sql11", to: "sql11b", rel: "etlTo" },
  { from: "sql11", to: "sql6", rel: "etlTo" },
  { from: "sql11", to: "sql4", rel: "etlTo" },
  { from: "sql11", to: "sql2", rel: "etlTo" },
  { from: "sql11", to: "sql1", rel: "etlTo" },
  { from: "sql11", to: "sql5", rel: "etlTo" },
  { from: "sql11", to: "p2p", rel: "configure" },
  { from: "sql8", to: "datacap", rel: "replicate" },
  { from: "sql3", to: "datacap", rel: "replicate" },
  { from: "sql11b", to: "datacap", rel: "connectedTo" },
  { from: "sql6", to: "datacap", rel: "replicate" },
  { from: "sql4", to: "datacap", rel: "replicate" },
  { from: "sql2", to: "rep01", rel: "connectedTo" },
  { from: "sql1", to: "rep01", rel: "connectedTo" },
  { from: "sql5", to: "rep01", rel: "connectedTo" },
  { from: "p2p", to: "rep01", rel: "allocatedTo" },
  { from: "datacap", to: "plus2", rel: "contains" },
  { from: "decisionpro", to: "ec2b", rel: "installedOn" },
  { from: "decisionpro", to: "ec2k", rel: "installedOn" },
  { from: "ec2b", to: "i03", rel: "runsOn" },
  { from: "ec2k", to: "i06", rel: "runsOn" },
  { from: "i03", to: "ip10", rel: "allocatedTo" },
  { from: "i03", to: "vpc083", rel: "runsOn" },
  { from: "i03", to: "sgmid1", rel: "securedBy" },
  { from: "i06", to: "ip97", rel: "allocatedTo" },
  { from: "i06", to: "vpcb", rel: "runsOn" },
  { from: "i06", to: "sgmid2", rel: "securedBy" },
  { from: "ip10", to: "i01c", rel: "runsOn" },
  { from: "vpc083", to: "nat", rel: "contains" },
  { from: "ip97", to: "i013", rel: "runsOn" },
  { from: "vpcb", to: "intapp", rel: "contains" },
  { from: "i01c", to: "sg069", rel: "securedBy" },
  { from: "nat", to: "elb1", rel: "connectedTo" },
  { from: "i013", to: "sg0e5", rel: "securedBy" },
  { from: "intapp", to: "sg065", rel: "securedBy" },
  { from: "intapp", to: "elb2", rel: "connectedTo" },
  { from: "vpc083", to: "nat", rel: "configure" },
];

export const NODE_MAP = Object.fromEntries(NODES.map((node) => [node.id, node])) as Record<string, CiNode>;

export function pathOf(id: string): { nodes: Set<string>; edges: Set<string> } {
  const nodes = new Set<string>([id]);
  const edges = new Set<string>();

  const walk = (direction: "up" | "down") => {
    const queue = [id];
    const seen = new Set<string>([id]);
    while (queue.length) {
      const current = queue.shift()!;
      for (const edge of EDGES) {
        const next = direction === "down" ? (edge.from === current ? edge.to : null) : edge.to === current ? edge.from : null;
        if (!next) continue;
        edges.add(`${edge.from}-${edge.to}-${edge.rel}`);
        if (!seen.has(next)) {
          seen.add(next);
          nodes.add(next);
          queue.push(next);
        }
      }
    }
  };

  walk("up");
  walk("down");
  return { nodes, edges };
}

export function compactLabel(node: CiNode) {
  if (node.icon === "ec2" || node.icon === "sg" || node.icon === "vpc" || node.icon === "nat" || node.icon === "elb") {
    return node.short.length > 16 ? `${node.short.slice(0, 14)}…` : node.short;
  }
  return node.short;
}

export function blastRadius(id: string) {
  const path = pathOf(id);
  const related = NODES.filter((node) => path.nodes.has(node.id));
  return {
    services: related.length,
    incidents: related.filter((node) => node.incident).length,
    changes: related.filter((node) => node.pendingChange).length,
    vulns: related.filter((node) => node.vuln).length,
  };
}

export function nodeHasStatus(node: CiNode, status: StatusKind) {
  if (status === "incident") return Boolean(node.incident);
  if (status === "pending") return Boolean(node.pendingChange);
  if (status === "completed") return Boolean(node.completedChange);
  return Boolean(node.vuln);
}

export function curve(from: { x: number; y: number }, to: { x: number; y: number }) {
  const mx = (from.x + to.x) / 2;
  const my = (from.y + to.y) / 2;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const bend = Math.min(28, len * 0.18);
  const ox = (-dy / len) * bend;
  const oy = (dx / len) * bend;
  return `M ${from.x} ${from.y} Q ${mx + ox} ${my + oy} ${to.x} ${to.y}`;
}
