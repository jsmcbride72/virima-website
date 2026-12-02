import { Link } from "react-router-dom";
import { ArrowIcon, CheckIcon } from "../components/Icons";
import { PageHero, Section, SectionHeading } from "../components/Section";
import { Seo } from "../components/Seo";
import { VividMap } from "../components/VividMap";

const blocks = [
  {
    id: "discover",
    kicker: "Discovery",
    title: "Find the estate, and remember who said so.",
    lede: "Virima discovers across the hybrid estate with agents, agentless credentials, and cloud APIs. The point is not a bigger spreadsheet. It is a record that can explain itself.",
    points: [
      "Agent-based discovery for Windows, Mac, and Linux, alongside agentless scans.",
      "Cloud discovery for the accounts you actually operate, including AWS, Azure, and GCP.",
      "Scheduled passes you set per segment, so the volatile tier is scanned tighter than the stable one.",
      "Attribute-level source, so two tools disagreeing is a conflict to resolve, not a silent overwrite.",
    ],
  },
  {
    id: "cmdb",
    kicker: "Automated CMDB",
    title: "A CMDB populated by discovery, not by good intentions.",
    lede: "The CMDB is the system of record. Virima fills it from scans, imports, and the people who own a service, then keeps duplicates from piling up.",
    points: [
      "More than a thousand asset types, with room to add the ones your estate invented.",
      "Normalization and de-duplication so the same server does not become three CIs.",
      "Lifecycle from deploy through decommission, including the retired gear that should leave the map.",
      "ITAM for hardware, software, licenses, and contracts — included, not a second product.",
    ],
  },
] as const;

export function Platform() {
  return (
    <>
      <Seo
        title="Platform — Discovery, CMDB, and ViVID | Virima"
        description="Virima discovery, an automated CMDB, and ViVID service mapping. Live dependency context for changes, incidents, and the agents that act on your estate."
      />
      <PageHero
        kicker="Platform"
        title="The runtime layer under your ITSM."
        lede="Discovery, the CMDB, and ViVID™ service mapping are one platform. Your tickets stay where they are. The picture those tickets depend on stops going stale."
      >
        <div className="flex flex-col gap-2 sm:flex-row">
          <Link to="/free-trial" className="btn-primary">
            See Your First Map in 60 Min
            <ArrowIcon />
          </Link>
          <Link to="/pricing" className="btn-line">
            See pricing
          </Link>
        </div>
      </PageHero>
      {blocks.map((block, index) => (
        <Section key={block.id} id={block.id} className={index % 2 === 0 ? "bg-paper" : "bg-white"}>
          <div className="grid items-start gap-8 lg:grid-cols-2">
            <div>
              <SectionHeading kicker={block.kicker} title={block.title} lede={block.lede} />
              <ul className="mt-6 space-y-3">
                {block.points.map((point) => (
                  <li key={point} className="flex gap-2 text-sm leading-relaxed">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            {block.id === "discover" ? (
              <div className="card p-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-500">Where an attribute came from</p>
                <ul className="mt-4 space-y-3 text-sm">
                  {[
                    ["Hostname", "app-srv-03", "Discovery agent"],
                    ["Image", "lending-api:2026.11", "Cloud API"],
                    ["Owner", "Lending platform", "Service owner"],
                    ["IP", "10.4.12.18", "Credentialed scan"],
                  ].map(([field, value, source]) => (
                    <li key={field} className="grid grid-cols-1 gap-0.5 border-b border-line pb-3 sm:grid-cols-3">
                      <span className="text-ink-500">{field}</span>
                      <span className="font-semibold">{value}</span>
                      <span className="text-ink-500 sm:text-right">{source}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="card p-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-500">CMDB health, in plain terms</p>
                <ul className="mt-4 space-y-3 text-sm">
                  {[
                    ["Duplicates waiting", "Caught before they sync downstream"],
                    ["Owner coverage", "Blank owners are a queue, not a surprise"],
                    ["Stale CIs", "Age is visible, so retirement is a decision"],
                    ["Downstream", "ServiceNow, Jira, Ivanti, HaloITSM"],
                  ].map(([label, detail]) => (
                    <li key={label} className="border-b border-line pb-3">
                      <p className="font-semibold">{label}</p>
                      <p className="text-ink-500">{detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Section>
      ))}
      <Section id="vivid" className="bg-paper">
        <SectionHeading
          kicker="ViVID service mapping"
          title="The map is the product moment."
          lede="ViVID builds service maps from discovery and from the service definitions you set. Incidents, pending changes, and vulnerabilities overlay the same view. Select a node — this one is sample data."
        />
        <ul className="mt-6 grid gap-3 sm:grid-cols-3">
          {[
            "Blast radius and impacted CIs before a change is approved.",
            "Incident and change context when a supported ITSM is connected.",
            "Vulnerability findings on the service they threaten, not in a side report.",
          ].map((item) => (
            <li key={item} className="card p-4 text-sm leading-relaxed">
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-4">
          <VividMap />
        </div>
      </Section>
      <section className="bg-white px-4 pb-14 sm:pb-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 rounded-3xl border border-line bg-paper p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Sixty minutes to a first map.</h2>
            <p className="mt-1 text-sm text-ink-500">No per-module fee on the other side of it. Business Pro is $395/mo.</p>
          </div>
          <Link to="/free-trial" className="btn-primary">
            See Your First Map in 60 Min
            <ArrowIcon />
          </Link>
        </div>
      </section>
    </>
  );
}
