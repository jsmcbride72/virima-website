export type IntegrationItem = {
  name: string;
  category: string;
  summary: string;
};

export const INTEGRATION_CATEGORIES = [
  "All",
  "ITSM",
  "Cloud",
  "Containers",
  "Hypervisors",
  "Network",
  "IPAM",
  "Endpoint",
  "Event management",
  "Warranty",
  "Identity",
  "Vulnerabilities",
  "Cloud storage",
] as const;

export const INTEGRATIONS: IntegrationItem[] = [
  { name: "ServiceNow", category: "ITSM", summary: "Bi-directional sync. No admin agent and zero custom code." },
  { name: "Jira Service Management", category: "ITSM", summary: "Syncs into JSM Assets without pre-built schemas." },
  { name: "Ivanti", category: "ITSM", summary: "Ivanti Neurons for Discovery with Service Mapping, including Cherwell." },
  { name: "Halo ITSM", category: "ITSM", summary: "Halo customers can buy Virima through Halo and its partners." },
  { name: "Xurrent", category: "ITSM", summary: "Formerly 4me. Bi-directional discovery and service mapping." },
  { name: "Hornbill", category: "ITSM", summary: "Bi-directional ITSM sync for Hornbill customers." },
  { name: "TeamDynamix", category: "ITSM", summary: "No-code integration that syncs bi-directionally in minutes." },
  { name: "AWS", category: "Cloud", summary: "EC2 and the wider AWS control plane, including a Discovery App that can run in-cloud." },
  { name: "Azure", category: "Cloud", summary: "Azure VMs, VPCs, and App Gateways alongside the on-prem CMDB." },
  { name: "AWS EKS", category: "Containers", summary: "Kubernetes on AWS, discovered through the cloud API path." },
  { name: "Azure AKS", category: "Containers", summary: "Azure Kubernetes Service alongside Azure IaaS." },
  { name: "Kubernetes", category: "Containers", summary: "Cluster workloads and the services that depend on them." },
  { name: "OpenShift", category: "Containers", summary: "Red Hat OpenShift as a discovery source for the CMDB." },
  { name: "Docker", category: "Containers", summary: "Container hosts discovered where the probe or API can see them." },
  { name: "VMware", category: "Hypervisors", summary: "vCenter, including REST and VMware Aria Operations." },
  { name: "Microsoft Hyper-V", category: "Hypervisors", summary: "Hyper-V hosts and guests via discovery probes." },
  { name: "Nutanix", category: "Hypervisors", summary: "Nutanix clusters as a hypervisor and storage source." },
  { name: "Aruba", category: "Network", summary: "Campus and edge network gear through standard probes." },
  { name: "Cisco Meraki", category: "Network", summary: "Meraki dashboard inventory through the API path." },
  { name: "Juniper", category: "Network", summary: "Juniper devices alongside Cisco in credentialed discovery." },
  { name: "NetApp", category: "Network", summary: "NetApp storage, including relationships back to the hosts that use it." },
  { name: "Cato", category: "Network", summary: "Cato SASE as a network source for the CMDB." },
  { name: "Infoblox", category: "IPAM", summary: "IP address context from Infoblox next to discovered CIs." },
  { name: "Microsoft Intune", category: "Endpoint", summary: "Managed endpoints, including devices the office network never sees." },
  { name: "SCCM", category: "Endpoint", summary: "ConfigMgr inventory, and a path to deploy the discovery agent." },
  { name: "LogicMonitor", category: "Event management", summary: "Event context from LogicMonitor against the CMDB record." },
  { name: "SolarWinds", category: "Event management", summary: "SolarWinds as an event-management source." },
  { name: "Dell", category: "Warranty", summary: "Warranty lookup by serial for Dell hardware." },
  { name: "Lenovo", category: "Warranty", summary: "Warranty lookup by serial for Lenovo hardware." },
  { name: "LDAP", category: "Identity", summary: "Directory identity for ownership and access context." },
  { name: "Microsoft AD", category: "Identity", summary: "Active Directory as the identity source for people and computers." },
  { name: "Microsoft Entra", category: "Identity", summary: "SSO and SAML through Microsoft Entra." },
  { name: "Okta", category: "Identity", summary: "SSO and SAML. Okta stays the identity provider." },
  { name: "OneLogin", category: "Identity", summary: "SSO and SAML through OneLogin." },
  { name: "Ping Identity", category: "Identity", summary: "SSO and SAML through Ping Identity." },
  { name: "CyberArk", category: "Identity", summary: "Privileged access. Credentials used for discovery can come from the vault." },
  { name: "NIST NVD", category: "Vulnerabilities", summary: "Vulnerability intelligence included at no charge. This is the vulnerability source — not a scanner integration." },
  { name: "Dropbox", category: "Cloud storage", summary: "Link documents to the assets they describe." },
  { name: "Google Drive", category: "Cloud storage", summary: "Link documents to the assets they describe." },
  { name: "OneDrive", category: "Cloud storage", summary: "Link documents to the assets they describe." },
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
