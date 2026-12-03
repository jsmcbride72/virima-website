import { useSearchParams } from "react-router-dom";
import { ASSET_RANGES, DEMO_FOCUS, DEMO_TIMING, ROLES, assetRangeFromCount } from "../content";
import { Field, NetlifyForm } from "../components/forms";
import { PageHero } from "../components/Section";
import { Seo } from "../components/Seo";
import { NumberedNotes } from "../components/topicBands";

export function Demo() {
  const [params] = useSearchParams();
  const assets = Number(params.get("assets"));
  const focusParam = params.get("focus") ?? "";
  const focusDefault = DEMO_FOCUS.some((item) => item.value === focusParam) ? focusParam : "";
  const assetDefault = assetRangeFromCount(assets);

  return (
    <>
      <Seo
        title="Schedule a demo | Virima"
        description="Schedule a Virima demo around your estate: discovery, CMDB, ViVID maps, or pricing. No company-size gate."
      />
      <PageHero
        kicker="Demo"
        title="A walkthrough on your estate, not a slide tour."
        lede="Tell us what you want to cover. We’ll reply with times. If you already ran the estimator, we kept that asset count so you don’t have to repeat it."
      />
      <section className="bg-paper">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:py-14">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Useful things to bring</h2>
            <div className="mt-4">
              <NumberedNotes
                items={[
                  "A service you do not trust the CMDB to describe.",
                  "The ITSM you want Virima to feed — ServiceNow, Jira Service Management, Ivanti, HaloITSM, or another.",
                  "A rough CI count, if you have one. The public price starts at $395/mo for 2,000 assets.",
                ]}
              />
            </div>
          </div>
          <NetlifyForm
            name="demo-request"
            submitLabel="Request a demo"
            renderSuccess={(data) => (
              <p>
                We’ll reply at <span className="font-semibold text-ink-950">{String(data.get("email") ?? "your email")}</span>{" "}
                with times for {String(data.get("company") ?? "your team")}.
              </p>
            )}
          >
            <Field label="Name" name="name" autoComplete="name" required />
            <Field label="Work email" name="email" type="email" autoComplete="email" required />
            <Field label="Company" name="company" autoComplete="organization" required />
            <Field label="Role" name="role" options={ROLES} />
            <Field label="What should we cover?" name="focus" options={DEMO_FOCUS} defaultValue={focusDefault} />
            <Field label="Timing" name="timing" options={DEMO_TIMING} />
            <Field label="Rough asset count" name="asset-range" options={ASSET_RANGES} defaultValue={assetDefault} />
            <Field label="Anything we should know?" name="notes" multiline placeholder="A change window, an audit, a CMDB you don’t trust…" />
          </NetlifyForm>
        </div>
      </section>
    </>
  );
}
