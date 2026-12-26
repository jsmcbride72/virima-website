import { Link } from "react-router-dom";
import { DEMO_URL } from "../data/live";
import { ArrowIcon } from "../components/Icons";
import { IconBadge, type IconName } from "../components/icons";
import { Section, SectionHeading } from "../components/Section";
import { Seo } from "../components/Seo";
import { SiteLink } from "../components/SiteLink";
import { ClosingCta } from "../components/siteBlocks";
import { HOME_LOOPS, StudioFrame } from "../components/visuals";

const QUESTIONS: { icon: IconName; text: string }[] = [
  { icon: "search", text: "What exists right now?" },
  { icon: "network", text: "How is it connected?" },
  { icon: "refresh", text: "What changed — and when?" },
  { icon: "shield-alert", text: "What could break?" },
  { icon: "user", text: "Who owns it?" },
];

const PILLARS: { icon: IconName; title: string; to: string; body: string }[] = [
  {
    icon: "discovery",
    title: "Discover with authority",
    to: "/platform/discovery",
    body: "Agentless credentialed scans, agents, passive collection, cloud APIs, third-party endpoint tools, and direct integrations. Every attribute keeps a source and a confidence score.",
  },
  {
    icon: "vivid",
    title: "Understand in context",
    to: "/platform/vivid",
    body: "ViVID, impact-path tracing, overlays, multi-tier mapping, and a blast radius scoped to the decision in front of you.",
  },
  {
    icon: "shield-check",
    title: "Govern every action",
    to: "/platform/cmdb",
    body: "An audit trail, RBAC, health scoring, lifecycle states, and change risk assessment. Rules travel with the data.",
  },
];

const CONDITIONS: { icon: IconName; text: string }[] = [
  { icon: "refresh", text: "Fresh at the moment of the decision." },
  { icon: "git-branch", text: "Relationships present, not implied." },
  { icon: "cable", text: "Every action traces back to the data it used." },
  { icon: "shield", text: "Rules travel with the data. Treat an override as diagnostic information, not as noise." },
];

const AUDIENCES: { icon: IconName; title: string; body: string }[] = [
  { icon: "landmark", title: "Strategic decision makers", body: "CIOs, CTOs, CISOs, VPs of IT, and GRC." },
  { icon: "server", title: "I&O leaders", body: "The people who own the estate and the change calendar." },
  { icon: "ticket", title: "ITSM and asset management", body: "The teams who will be asked why the record and the runtime disagree." },
  { icon: "cpu", title: "Technical influencers", body: "Engineers, SREs, security admins, and architects." },
];

export function TrustedTruth() {
  return (
    <>
      <Seo
        title="Trusted Runtime Truth | Virima"
        description="Trusted Runtime Truth is Virima’s operational context layer: five questions, three pillars, and the conditions an agent has to clear before it acts."
      />
      <header className="border-b border-line bg-white">
        <div className="mx-auto grid max-w-7xl items-stretch gap-6 px-4 py-8 sm:py-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-8 lg:py-12">
          <div className="flex min-w-0 flex-col justify-center">
            <nav aria-label="Breadcrumb" className="text-sm text-ink-500">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li>
                  <Link to="/platform" className="font-semibold text-pine hover:underline">
                    Platform
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="font-medium text-ink-700">Trusted Runtime Truth</li>
              </ol>
            </nav>
            <div className="mt-4 flex items-center gap-3">
              <IconBadge name="truth" variant="emerald" size="md" />
              <p className="kicker">Trusted Runtime Truth</p>
            </div>
            <h1 className="mt-3 text-4xl font-semibold leading-[1.12] tracking-tight text-ink-950 text-balance sm:text-5xl">
              The operational context layer under agentic IT.
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-700">
              It uniquely combines machine-driven accuracy with human context: assets, services, dependencies, ownership,
              change history, and blast radius. It is not a dashboard. It is not a workflow log.
            </p>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              <SiteLink href={DEMO_URL} className="btn-primary">
                Schedule Demo
                <ArrowIcon />
              </SiteLink>
              <Link to="/platform" className="btn-line">
                See the platform
              </Link>
            </div>
          </div>
          <StudioFrame {...HOME_LOOPS.agentic} priority badge="Live record" fill className="min-h-64 lg:min-h-[22rem]" />
        </div>
      </header>

      <Section className="bg-paper">
        <SectionHeading kicker="Five questions" title="What the record has to answer." />
        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {QUESTIONS.map((question, index) => (
            <li key={question.text} className="card flex h-full flex-col p-4">
              <div className="flex items-center justify-between gap-3">
                <IconBadge name={question.icon} variant="emerald" size="sm" />
                <span className="font-mono text-[11px] text-pine">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <p className="mt-3 text-base font-semibold leading-snug">{question.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section className="bg-white">
        <SectionHeading kicker="Three pillars" title="Discover. Understand. Govern." />
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {PILLARS.map((pillar, index) => (
            <Link key={pillar.title} to={pillar.to} className="card group tap-card rise-card flex h-full flex-col p-5">
              <span className="flex items-start justify-between gap-3">
                <IconBadge name={pillar.icon} variant="emerald" size="md" />
                <span className="font-mono text-xs text-pine">{String(index + 1).padStart(2, "0")}</span>
              </span>
              <h3 className="mt-3 text-xl font-semibold text-ink-950">{pillar.title}</h3>
              <p className="mt-2 flex-1 text-base leading-relaxed text-ink-700">{pillar.body}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-pine">
                Go deeper
                <ArrowIcon />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section className="bg-paper">
        <SectionHeading
          kicker="Data layer for automated action"
          title="Four conditions before an agent acts."
          lede="Freshness, relationships, traceability, and rules that travel with the data. If an agent overrides the record, that override is diagnostic — it is telling you the data or the rule was not good enough."
        />
        <ol className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {CONDITIONS.map((item, index) => (
            <li key={item.text} className="card flex h-full flex-col p-5">
              <div className="flex items-center justify-between gap-3">
                <IconBadge name={item.icon} variant="emerald" size="md" />
                <span className="font-mono text-sm font-semibold text-pine">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <p className="mt-4 text-base font-semibold leading-relaxed text-pretty text-ink-950">{item.text}</p>
            </li>
          ))}
        </ol>
        <p className="card mt-4 p-5 text-base leading-relaxed text-ink-700">
          Virima works with any agent through the REST API. The same context syncs bi-directionally to ServiceNow, Jira
          Service Management, Ivanti, Halo, Xurrent, Hornbill, and TeamDynamix. Other sources on the positioning page
          include AWS, Azure, Kubernetes, OpenShift, VMware, Nutanix, NetApp, Okta, CyberArk, Intune, SCCM, and NIST NVD.
          That page’s longer text also names GCP. Cloud discovery on the integrations directory is led by AWS and Azure.
        </p>
      </Section>

      <Section className="bg-white">
        <SectionHeading kicker="Who it is for" title="The same picture, four audiences." />
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {AUDIENCES.map((item) => (
            <article key={item.title} className="card flex h-full gap-3 p-5">
              <IconBadge name={item.icon} variant="subtle" size="md" />
              <div className="min-w-0">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-ink-700">{item.body}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 text-base leading-relaxed text-ink-700">
          First map target: 60 minutes. Attribute authority is the point of the reconciliation rules — a source on every
          field, not a silent overwrite.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link to="/platform/discovery" className="btn-line">
            IT Discovery
          </Link>
          <Link to="/platform/cmdb" className="btn-line">
            CMDB
          </Link>
          <Link to="/platform/vivid" className="btn-line">
            ViVID™
          </Link>
          <Link to="/integrations/all-integrations" className="btn-line">
            Integrations
          </Link>
        </div>
      </Section>

      <ClosingCta />
    </>
  );
}
