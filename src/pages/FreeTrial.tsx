import { useSearchParams } from "react-router-dom";
import { ASSET_RANGES, ROLES, assetRangeFromCount } from "../content";
import { Field, NetlifyForm } from "../components/forms";
import { PageHero } from "../components/Section";
import { Seo } from "../components/Seo";
import { NumberedNotes } from "../components/topicBands";

export function FreeTrial() {
  const [params] = useSearchParams();
  const assets = Number(params.get("assets"));
  const assetDefault = assetRangeFromCount(assets);

  return (
    <>
      <Seo
        title="See your first map in 60 minutes | Virima"
        description="Request a 60-minute Virima first map. Tell us who you are and where to reply. No company-size gate and no requirement to replace your ITSM."
      />
      <PageHero
        kicker="60-minute first map"
        title="Your first map in about 60 minutes."
        lede="Tell us how to reach you. We’ll set up a first discovery pass and open a ViVID™ view. Business Pro, if you continue, is $395/mo for 2,000 assets — modules included."
      />
      <section className="bg-paper">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:py-14">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">What the hour is for</h2>
            <div className="mt-4">
              <NumberedNotes
                items={[
                  <>
                    <span className="font-semibold text-ink-950">Point discovery at a slice of the estate.</span> Agent, agentless, or a cloud account — whichever you can reach this week.
                  </>,
                  <>
                    <span className="font-semibold text-ink-950">Open the map.</span> A service, its CIs, and the relationships ViVID can already draw.
                  </>,
                  <>
                    <span className="font-semibold text-ink-950">Decide with the picture in front of you.</span> Keep your ITSM. Pricing stays the public Business Pro number unless the estate needs Enterprise.
                  </>,
                ]}
              />
            </div>
          </div>
          <NetlifyForm
            name="free-trial"
            submitLabel="Request my first map"
            renderSuccess={(data) => (
              <p>
                We’ll reply at <span className="font-semibold text-ink-950">{String(data.get("email") ?? "your email")}</span>{" "}
                to schedule the first discovery pass for {String(data.get("company") ?? "your team")}.
              </p>
            )}
          >
            <Field label="Name" name="name" autoComplete="name" required />
            <Field label="Work email" name="email" type="email" autoComplete="email" required />
            <Field label="Company" name="company" autoComplete="organization" required />
            <Field label="Role" name="role" options={ROLES} />
            <Field label="Rough asset count" name="asset-range" options={ASSET_RANGES} defaultValue={assetDefault} />
            <Field label="What do you want to see first?" name="notes" multiline placeholder="A service, a cloud account, a painful CI…" />
          </NetlifyForm>
        </div>
      </section>
    </>
  );
}
