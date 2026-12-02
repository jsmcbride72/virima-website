import { ROLES } from "../content";
import { SUPPORT_URL } from "../data/nav";
import { Field, NetlifyForm } from "../components/forms";
import { PageHero, Section } from "../components/Section";
import { Seo } from "../components/Seo";

export function Contact() {
  return (
    <>
      <Seo
        title="Contact | Virima"
        description="Contact Virima. The team responds within one business day. Support stays on the support wiki and the in-app portal."
      />
      <PageHero
        kicker="Contact"
        title="A person replies within one business day."
        lede="No bots on this form. Product support goes to the support wiki or the in-app portal. Partnerships go to the partner team — say so in the message and it will be routed."
      />
      <Section className="bg-[#F6F8FB]">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <NetlifyForm
            name="contact"
            submitLabel="Send"
            renderSuccess={(data) => (
              <p>
                Thanks. We’ll reply at <span className="font-semibold text-ink-950">{String(data.get("email") ?? "your email")}</span>{" "}
                within one business day.
              </p>
            )}
          >
            <Field label="Name" name="name" required autoComplete="name" />
            <Field label="Work email" name="email" type="email" required autoComplete="email" />
            <Field label="Company" name="company" required autoComplete="organization" />
            <Field label="Role" name="role" options={ROLES} />
            <Field label="How can we help?" name="message" multiline required />
          </NetlifyForm>
          <aside className="space-y-3">
            <article className="card p-4 text-sm leading-relaxed">
              <p className="font-semibold">Support</p>
              <p className="mt-1 text-ink-500">Existing customers should use the in-app portal or the support wiki.</p>
              <a href={SUPPORT_URL} className="mt-2 inline-block font-semibold text-pine">
                Open the support wiki
              </a>
            </article>
            <article className="card p-4 text-sm leading-relaxed">
              <p className="font-semibold">Offices</p>
              <p className="mt-1 text-ink-500">Cumming, Georgia, and Bengaluru, India.</p>
            </article>
          </aside>
        </div>
      </Section>
    </>
  );
}
