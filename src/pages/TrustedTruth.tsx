import { Link } from "react-router-dom";
import { NavMark } from "../components/affordance";
import { Glyph, type GlyphName } from "../components/Glyph";
import { PageHero, Section, SectionHeading } from "../components/Section";
import { Seo } from "../components/Seo";
import { StudioFrame, VISUALS } from "../components/visuals";

const QUESTIONS = [
  "What exists right now?",
  "How is it connected?",
  "What changed — and when?",
  "What could break?",
  "Who owns it?",
];

const PILLARS = [
  {
    title: "Discover with authority",
    to: "/platform/discovery",
    body: "Agentless credentialed scans, agents, passive collection, cloud APIs, third-party endpoint tools, and direct integrations. Every attribute keeps a source and a confidence score.",
  },
  {
    title: "Understand in context",
    to: "/platform/vivid",
    body: "ViVID, impact-path tracing, overlays, multi-tier mapping, and a blast radius scoped to the decision in front of you.",
  },
  {
    title: "Govern every action",
    to: "/platform/cmdb",
    body: "An audit trail, RBAC, health scoring, lifecycle states, and change risk assessment. Rules travel with the data.",
  },
];

const CONDITIONS: { icon: GlyphName; text: string }[] = [
  { icon: "refresh", text: "Fresh at the moment of the decision." },
  { icon: "git", text: "Relationships present, not implied." },
  { icon: "link", text: "Every action traces back to the data it used." },
  { icon: "shield", text: "Rules travel with the data. Treat an override as diagnostic information, not as noise." },
];

const AUDIENCES = [
  { title: "Strategic decision makers", body: "CIOs, CTOs, CISOs, VPs of IT, and GRC." },
  { title: "I&O leaders", body: "The people who own the estate and the change calendar." },
  { title: "ITSM and asset management", body: "The teams who will be asked why the record and the runtime disagree." },
  { title: "Technical influencers", body: "Engineers, SREs, security admins, and architects." },
];

export function TrustedTruth() {
  return (
    <>
      <Seo
        title="Trusted Runtime Truth | Virima"
        description="Trusted Runtime Truth is Virima’s operational context layer: five questions, three pillars, and the conditions an AI agent has to clear before it acts."
      />
      <PageHero
        kicker="Trusted Runtime Truth"
        title="The operational context layer under agentic IT."
        lede="It uniquely combines machine-driven accuracy with human context: assets, services, dependencies, ownership, change history, and blast radius. It is not a dashboard. It is not a workflow log."
        visual={<StudioFrame {...VISUALS.runtime} priority badge="Live record" />}
      >
        <Link to="/free-trial" className="btn-primary">
          See your first map in 60 min
        </Link>
      </PageHero>
      <Section className="bg-[#F6F8FB]">
        <SectionHeading kicker="Five questions" title="What the record has to answer." />
        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {QUESTIONS.map((question, index) => (
            <li key={question} className="card p-4">
              <span className="font-mono text-[11px] text-pine">0{index + 1}</span>
              <p className="mt-2 text-base font-semibold leading-snug">{question}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section className="bg-white">
        <SectionHeading kicker="Three pillars" title="Discover. Understand. Govern." />
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {PILLARS.map((pillar, index) => (
            <Link key={pillar.title} to={pillar.to} className="card group tap-card flex h-full flex-col p-5">
              <span className="flex items-start justify-between gap-3">
                <span className="font-mono text-xs text-pine">0{index + 1}</span>
                <NavMark />
              </span>
              <h3 className="mt-2 text-xl font-semibold text-ink-950">{pillar.title}</h3>
              <p className="mt-2 flex-1 text-base leading-relaxed text-ink-700">{pillar.body}</p>
              <span className="mt-4 text-sm font-semibold text-pine">Go deeper</span>
            </Link>
          ))}
        </div>
      </Section>
      <Section className="bg-[#F6F8FB]">
        <SectionHeading
          kicker="Data layer for AI agents"
          title="Four conditions before an agent acts."
          lede="Freshness, relationships, traceability, and rules that travel with the data. If an agent overrides the record, that override is diagnostic — it is telling you the data or the rule was not good enough."
        />
        <ol className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {CONDITIONS.map((item, index) => (
            <li key={item.text} className="card flex h-full flex-col p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#E8F8EE] text-[#116B34]">
                  <Glyph name={item.icon} />
                </span>
                <span className="font-mono text-sm font-semibold text-[#116B34]">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <p className="mt-4 text-base font-semibold leading-relaxed text-pretty text-ink-950">{item.text}</p>
            </li>
          ))}
        </ol>
        <p className="card mt-4 p-5 text-base leading-relaxed text-ink-700">
          Virima works with any AI agent through the REST API. The same context syncs bi-directionally to ServiceNow, Jira Service Management, Ivanti, Halo, Xurrent, Hornbill, and TeamDynamix. Other sources on the positioning page include AWS, Azure, Kubernetes, OpenShift, VMware, Nutanix, NetApp, Okta, CyberArk, Intune, SCCM, and NIST NVD. That page’s longer text also names GCP. Cloud discovery on the integrations directory is led by AWS and Azure.
        </p>
      </Section>
      <Section className="bg-white">
        <SectionHeading kicker="Who it is for" title="The same picture, four audiences." />
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {AUDIENCES.map((item) => (
            <article key={item.title} className="card p-5">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-ink-700">{item.body}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-base leading-relaxed text-ink-700">First map target: 60 minutes. Attribute authority is the point of the reconciliation rules — a source on every field, not a silent overwrite.</p>
      </Section>
    </>
  );
}
