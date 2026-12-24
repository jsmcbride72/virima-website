import type { IconName } from "../components/icons";

export type IntegrationItem = {
  name: string;
  category: string;
  summary: string;
};

export const INTEGRATION_LOGOS: Record<string, string> = {
  Aruba: "/assets/logos/integrations/aruba.svg",
  AWS: "/assets/logos/integrations/aws.png",
  "AWS EKS": "/assets/logos/integrations/aws-eks.svg",
  Azure: "/assets/logos/integrations/azure.png",
  "Azure AKS": "/assets/logos/integrations/azure-aks.svg",
  CATO: "/assets/logos/integrations/cato.png",
  "Cisco Meraki": "/assets/logos/integrations/cisco-meraki.svg",
  CyberArk: "/assets/logos/integrations/cyberark.svg",
  Dell: "/assets/logos/integrations/dell.svg",
  Docker: "/assets/logos/integrations/docker.svg",
  Dropbox: "/assets/logos/integrations/dropbox.png",
  "Google Drive": "/assets/logos/integrations/google-drive.png",
  "Halo ITSM": "/assets/logos/integrations/halo.svg",
  Hornbill: "/assets/logos/integrations/hornbill.png",
  Infoblox: "/assets/logos/integrations/infoblox.svg",
  Ivanti: "/assets/logos/integrations/ivanti.png",
  "JIRA Service Management": "/assets/logos/integrations/jira.png",
  Juniper: "/assets/logos/integrations/juniper.svg",
  Kubernetes: "/assets/logos/integrations/kubernetes.svg",
  LDAP: "/assets/logos/integrations/ldap.png",
  Lenovo: "/assets/logos/integrations/lenovo.svg",
  LogicMonitor: "/assets/logos/integrations/logicmonitor.svg",
  "Microsoft AD": "/assets/logos/integrations/microsoft-ad.svg",
  "Microsoft Entra": "/assets/logos/integrations/microsoft-entra.svg",
  "Microsoft Hyper-v": "/assets/logos/integrations/hyper-v.svg",
  "Microsoft Intune": "/assets/logos/integrations/intune.svg",
  NetApp: "/assets/logos/integrations/netapp.svg",
  "NIST NVD": "/assets/logos/integrations/nvd.svg",
  Nutanix: "/assets/logos/integrations/nutanix.svg",
  Okta: "/assets/logos/integrations/okta.png",
  OneDrive: "/assets/logos/integrations/onedrive.svg",
  OneLogin: "/assets/logos/integrations/onelogin.svg",
  Openshift: "/assets/logos/integrations/openshift.svg",
  "Ping Identity": "/assets/logos/integrations/ping.svg",
  SCCM: "/assets/logos/integrations/sccm.svg",
  ServiceNow: "/assets/logos/integrations/servicenow.png",
  Solarwinds: "/assets/logos/integrations/solarwinds.png",
  TeamDynamix: "/assets/logos/integrations/teamdynamix.png",
  VMWare: "/assets/logos/integrations/vmware.png",
  Xurrent: "/assets/logos/integrations/xurrent.png",
};

export const INTEGRATION_CUSTOMERS = [
  { name: "Ivanti", src: "/assets/logos/customers/ivanti.png", height: 36 },
  { name: "The Bancorp", src: "/assets/logos/customers/bancorp.png", height: 34 },
  { name: "Hexagon", src: "/assets/logos/customers/hexagon.png", height: 36 },
  { name: "City of Los Angeles", src: "/assets/logos/customers/la.png", height: 40 },
  { name: "National General", src: "/assets/logos/customers/ng.png", height: 36 },
  { name: "Greif", src: "/assets/logos/customers/greif.png", height: 32 },
  { name: "Corient", src: "/assets/logos/customers/corient.png", height: 28 },
  { name: "Stifel", src: "/assets/logos/customers/stifel.png", height: 34 },
  { name: "BlueCross", src: "/assets/logos/customers/bluecross.png", height: 36 },
] as const;

export const INTEGRATION_CATEGORIES = [
  "Cloud",
  "Cloud Storage",
  "Containers",
  "Endpoint",
  "Event Management",
  "Hypervisors",
  "IAM",
  "IPAM",
  "ITSM",
  "Network Infrastructure",
  "Orchestration",
  "PAM",
  "SSO/SAML",
  "Vulnerabilities",
  "Warranty",
] as const;

export const INTEGRATION_CATEGORY_ICONS: Record<(typeof INTEGRATION_CATEGORIES)[number] | "All", IconName> = {
  All: "layout",
  Cloud: "cloud",
  "Cloud Storage": "hard-drive",
  Containers: "package",
  Endpoint: "laptop",
  "Event Management": "bell",
  Hypervisors: "layers",
  IAM: "users",
  IPAM: "network",
  ITSM: "ticket",
  "Network Infrastructure": "router",
  Orchestration: "workflow",
  PAM: "key",
  "SSO/SAML": "fingerprint",
  Vulnerabilities: "shield-alert",
  Warranty: "badge-check",
};

export const INTEGRATIONS: IntegrationItem[] = [
  { name: "Aruba", category: "Network Infrastructure", summary: "Connect Aruba network infrastructure to gain visibility into devices, configurations, and network relationships." },
  { name: "AWS", category: "Cloud", summary: "Connect AWS environments to discover resources, map dependencies, and maintain accurate cloud asset visibility." },
  { name: "AWS EKS", category: "Containers", summary: "Sync AWS EKS environments to track container workloads and supporting infrastructure for better resource governance." },
  { name: "Azure", category: "Cloud", summary: "Bring Azure assets and services into Virima for continuous discovery and dependency-aware visibility." },
  { name: "Azure AKS", category: "Containers", summary: "Integrate Azure AKS to align container workloads with assets and service context for better operational visibility." },
  { name: "CATO", category: "Network Infrastructure", summary: "Import Cato's SASE platform managed devices such as sockets and other network devices into Virima CMDB." },
  { name: "Cisco Meraki", category: "Network Infrastructure", summary: "Link Cisco Meraki networks to monitor devices, configurations, and connectivity across distributed environments." },
  { name: "CyberArk", category: "PAM", summary: "Integrate CyberArk to associate privileged access data with assets for stronger security and audit visibility across your IT environment." },
  { name: "Dell", category: "Warranty", summary: "Link Dell warranty data to assets for better lifecycle tracking and support visibility with accurate warranty status insights." },
  { name: "Docker", category: "Containers", summary: "Link Docker environments to associate containerized applications with underlying assets." },
  { name: "Dropbox", category: "Cloud Storage", summary: "Connect Dropbox to associate files and documentation with assets and services." },
  { name: "Google Drive", category: "Cloud Storage", summary: "Link Google Drive content with Virima assets to centralize documentation and context." },
  { name: "Halo ITSM", category: "ITSM", summary: "Connect Halo ITSM workflows with accurate asset data and service relationships." },
  { name: "Hornbill", category: "ITSM", summary: "Enhance Hornbill service management with live asset data and CMDB insights for better change impact analysis." },
  { name: "Infoblox", category: "IPAM", summary: "Integrate Infoblox to correlate IP address data with discovered network assets." },
  { name: "Ivanti", category: "ITSM", summary: "Align Ivanti incidents, changes, and requests with continuously discovered asset information for accurate impact assessment." },
  { name: "JIRA Service Management", category: "ITSM", summary: "Enrich Jira Service Management tickets with real-time asset, CMDB, and service dependency context." },
  { name: "Juniper", category: "Network Infrastructure", summary: "Bring Juniper network data into Virima to understand device inventory and operational context with real-time configuration insights." },
  { name: "Kubernetes", category: "Containers", summary: "Connect Kubernetes clusters to understand containerized workloads and their dependencies." },
  { name: "LDAP", category: "IAM", summary: "Use LDAP integration to authenticate users and manage directory-based access efficiently." },
  { name: "Lenovo", category: "Warranty", summary: "Associate Lenovo warranty information with assets to manage coverage and hardware lifecycle more effectively." },
  { name: "LogicMonitor", category: "Event Management", summary: "Correlate LogicMonitor alerts with assets and services for faster incident context." },
  { name: "Microsoft AD", category: "IAM", summary: "Leverage Microsoft AD to manage users, groups, and access control within Virima." },
  { name: "Microsoft Entra", category: "SSO/SAML", summary: "Use Microsoft Entra to enable secure, policy-based access and identity management for Virima users." },
  { name: "Microsoft Hyper-v", category: "Hypervisors", summary: "Track Hyper-V virtual machines and relationships with continuous discovery and visibility." },
  { name: "Microsoft Intune", category: "Endpoint", summary: "Connect Microsoft Intune to track managed endpoints and align device data with assets." },
  { name: "NetApp", category: "Network Infrastructure", summary: "Integrate NetApp systems to associate storage infrastructure with assets and service dependencies." },
  { name: "NIST NVD", category: "Vulnerabilities", summary: "Leverage NVD data to enrich assets with vulnerability intelligence for improved risk and remediation insights." },
  { name: "Nutanix", category: "Hypervisors", summary: "Bring Nutanix virtualization data into Virima to understand cluster topology and workload relationships." },
  { name: "Okta", category: "SSO/SAML", summary: "Manage identities securely across your technology stack with seamless Okta integration." },
  { name: "OneDrive", category: "Cloud Storage", summary: "Bring OneDrive files into Virima to support asset documentation and collaboration with centralized document access." },
  { name: "OneLogin", category: "SSO/SAML", summary: "Centralize authentication and simplify user access to Virima with OneLogin SSO across teams and applications with centralized identity management." },
  { name: "Openshift", category: "Containers", summary: "Bring OpenShift container environments into Virima to gain visibility into clusters, workloads, and relationships." },
  { name: "Ping Identity", category: "SSO/SAML", summary: "Enable secure access and identity management across Virima using Ping Identity integration." },
  { name: "SCCM", category: "Endpoint", summary: "Connect SCCM to align endpoint inventory, configurations, and device data with Virima assets." },
  { name: "ServiceNow", category: "ITSM", summary: "Integrate with ServiceNow to sync assets, services, and dependencies for faster incident and change resolution." },
  { name: "Solarwinds", category: "Event Management", summary: "Connect SolarWinds alerts to discovered assets and services for improved impact analysis." },
  { name: "TeamDynamix", category: "ITSM", summary: "Associate TeamDynamix tickets with assets and services for better impact awareness." },
  { name: "VMWare", category: "Hypervisors", summary: "Discover VMware virtual infrastructure and map dependencies across hosts and workloads." },
  { name: "Xurrent", category: "ITSM", summary: "Link Xurrent service workflows to real-time asset and dependency visibility." },
];

export type ItsmDetail = {
  id: string;
  name: string;
  summary: string;
  points: string[];
};

export const SERVICENOW_STEPS = [
  {
    title: "Multi-source scan",
    body: "140+ extendable probes, credential-based agentless discovery, lightweight agents, and API integrations.",
  },
  {
    title: "Reconcile",
    body: "Bidirectional de-duplication with attribute-level source tracking, ownership tags, and change history.",
  },
  {
    title: "Build the ViVID map",
    body: "Service definitions come from manual input, a spreadsheet, or an external integration. Dependencies are discovered.",
  },
  {
    title: "Governed sync",
    body: "No admin agent. Zero custom code. Pick a Virima blueprint, map it to ServiceNow tables (including custom objects), choose properties, and let asset-specific correlators prevent duplicates.",
  },
] as const;

export const ITSM_DETAILS: ItsmDetail[] = [
  {
    id: "servicenow",
    name: "ServiceNow",
    summary: "ServiceNow governs your workflows. Virima governs the truth behind them.",
    points: [
      "Source-level traceability, blast radius, and ownership-tagged CIs land on the ServiceNow record.",
      "Bi-directional sync: ownership changes, approvals, and enrichment notes come back.",
      "In-record action links trigger a Virima rescan or open a ViVID map from a CI.",
      "Release 6.1 added sync logs, the ability to abort an in-flight sync, and reverse sync.",
      "ServiceNow Discovery’s MID Server fits a tightly governed on-prem estate. Virima extends that to off-network endpoints and resolves conflicts by authority, not by which scan was last.",
    ],
  },
  {
    id: "jira",
    name: "Jira Service Management",
    summary: "Virima syncs into Jira Service Management Assets without pre-built schemas.",
    points: [
      "No extra licensing for Assets Data Manager.",
      "Jira users get the same blast radius ServiceNow users get. The map is not platform-locked.",
      "A published comparison, “Atlassian Assets Discovery vs Virima,” lives with the whitepapers.",
    ],
  },
  {
    id: "ivanti",
    name: "Ivanti",
    summary: "Ivanti Neurons for Discovery with Service Mapping, for Ivanti and Cherwell ITSM customers.",
    points: [
      "Cherwell is covered on this connector. There is a legacy Cherwell discovery and dependency-mapping path on virima.com.",
      "Ivanti named Virima a Technology Alliance Focus Excellence Award winner in 2023 and 2024.",
    ],
  },
  {
    id: "halo",
    name: "Halo ITSM",
    summary: "A strategic partnership: Halo customers can purchase Virima directly through Halo and Halo partners.",
    points: ["The same bi-directional pattern: discovery and service maps in, operational context back."],
  },
  {
    id: "xurrent",
    name: "Xurrent",
    summary: "Formerly 4me. The solution brief ties Virima’s trusted runtime truth to Sera AI.",
    points: ["Bi-directional discovery and service mapping, so the AI layer is not reading a stale export."],
  },
  {
    id: "hornbill",
    name: "Hornbill",
    summary: "Bi-directional ITSM sync for teams that run Hornbill.",
    points: ["Incidents and changes can overlay the ViVID map. Hornbill keeps the workflow."],
  },
  {
    id: "teamdynamix",
    name: "TeamDynamix",
    summary: "A no-code integration that syncs bi-directionally in minutes.",
    points: ["Same pattern as the other six: Virima holds the runtime record, TeamDynamix holds the ticket."],
  },
];
