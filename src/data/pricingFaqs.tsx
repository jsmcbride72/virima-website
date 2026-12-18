import type { ReactNode } from "react";
import { SiteLink } from "../components/SiteLink";
import { CONTACT_URL, DEMO_URL, PARTNERS_URL, TRIAL_URL } from "./live";

export const PRICING_FAQS: { id: string; question: string; answer: ReactNode }[] = [
  {
    id: "asset",
    question: "What is an asset?",
    answer: (
      <>
        <p>
          An asset is one standalone configuration item (CI) in your Virima CMDB. Each CI counts once, whether Virima
          discovers it, a third-party tool discovers it, you import it, or you create it manually. Examples of assets
          include:
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>Servers: physical servers, virtual machines, and hypervisor hosts</li>
          <li>Cloud resources: compute instances (such as AWS EC2 or Azure VMs), databases, and security groups</li>
          <li>Network devices: switches, routers, firewalls, and load balancers</li>
          <li>Storage</li>
          <li>End user devices: desktops and laptops</li>
          <li>Edge devices: printers, IP phones, and IoT devices</li>
          <li>Major software: SQL, Oracle, proprietary</li>
          <li>Web and application servers: IIS, Apache</li>
          <li>Enterprise services</li>
        </ul>
      </>
    ),
  },
  {
    id: "not-asset",
    question: "What doesn't count as an asset?",
    answer: (
      <>
        <p>These don't count toward your asset total:</p>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>Hardware components of a CI, such as hard drives, memory, and peripherals</li>
          <li>Operating systems</li>
          <li>Installed software (unless promoted to major software)</li>
          <li>Certificates</li>
        </ul>
        <p className="mt-3">
          You choose what to track. If you promote a component or a software item to a standalone CI, it counts as an
          asset. Enterprise plans are metered differently. See "How are Enterprise plans priced?"
        </p>
      </>
    ),
  },
  {
    id: "how-many",
    question: "How many assets will I need?",
    answer: (
      <p>
        <SiteLink href={CONTACT_URL} className="font-semibold text-pine">
          Talk to us.
        </SiteLink>{" "}
        We'll estimate your count from your environment and recommend the right plan.
      </p>
    ),
  },
  {
    id: "business-pro",
    question: "How does Business Pro pricing work?",
    answer: (
      <>
        <p>
          Business Pro pricing depends on the number of assets in your Virima CMDB. The plan starts at 2,000 assets and
          can expand up to 10,000 assets. There's no seat licensing, so your whole team gets access to Virima, with
          permissions set by role. Hardware and software records in Virima ITAM count only when they also exist as CIs
          in the CMDB.
        </p>
        <p className="mt-3">
          Some organizations choose the Enterprise plan with fewer than 10,000 assets, for example when they need more
          than three Discovery App installations, private hosting or on-prem deployment, or a dedicated Implementation
          Success Manager.
        </p>
        <p className="mt-3">
          <SiteLink href={CONTACT_URL} className="font-semibold text-pine">
            Talk to us.
          </SiteLink>{" "}
          We'll review your environment and recommend the right plan.
        </p>
      </>
    ),
  },
  {
    id: "enterprise-price",
    question: "How are Enterprise plans priced?",
    answer: (
      <p>
        For simplicity, Enterprise plans are priced based on only a few asset/CI types: number of server operating
        systems and all physical devices. All other asset/CI types are included so there is no hassle trying to figure
        out how many hypervisor and cloud resources, major software, applications, websites, etc. you are likely to
        have. We know those can be hard to account for when you have hundreds or thousands of them, and they constantly
        change, so we made it a lot simpler to size the right plan. Just like with the Business Pro plan, we think this
        is simple enough but if you still have questions or want a quote,{" "}
        <SiteLink href={CONTACT_URL} className="font-semibold text-pine">
          talk to us
        </SiteLink>
        .
      </p>
    ),
  },
  {
    id: "difference",
    question: "What is the difference between Business Pro and Enterprise?",
    answer: (
      <>
        <p>
          Both plans run on the same Virima platform and include the native CMDB with ViVID™ Service Mapping, IT Asset
          Management, Vulnerability Insights, all integrations, and full REST API access.
        </p>
        <p className="mt-3">The plans differ in scale, support, and deployment options.</p>
        <p className="mt-3">
          Business Pro fits small and midsize environments. It includes 2,000 assets, expandable up to 10,000 without
          changing plans, plus three discovery app installations, standard support through the in-app Support Portal,
          and three hours of onboarding consultation.
        </p>
        <p className="mt-3">
          Enterprise fits larger environments and teams. It has no cap on total CMDB assets and adds unlimited discovery
          app installations, a dedicated Implementation Success Manager, priority support with same-business-day
          response, and private hosting or on-prem deployment. Onboarding is scoped to your specific requirements.
        </p>
      </>
    ),
  },
  {
    id: "overage",
    question: "What happens if we go over our Business Pro asset count?",
    answer: (
      <>
        <p>
          Your service continues. Discovery keeps running, and your data stays in the CMDB. If you pass your included
          assets, we'll help you choose one of three paths:
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>
            Lower your count. Mark retired items as decommissioned, tune discovery scans and data imports, or set
            business rules so only the CIs that matter reach the CMDB.
          </li>
          <li>Add capacity. Expand up to 10,000 assets, and we'll prorate your billing to right-size your plan.</li>
          <li>Past 10,000 assets, Enterprise is the right plan.</li>
        </ul>
      </>
    ),
  },
  {
    id: "billing",
    question: "How does billing work?",
    answer: (
      <p>
        Both plans are annual subscriptions, billed once a year in advance. Enterprise customers can discuss multi-year
        terms during the quote process. We have flexible payment options.
      </p>
    ),
  },
  {
    id: "vivid",
    question: "Is ViVID™ Service Mapping included?",
    answer: (
      <>
        <p>Yes. ViVID™ Service Mapping is included in both Business Pro and Enterprise, not an add-on.</p>
        <p className="mt-3">
          Incident and Change overlays on your service maps require a supported ITSM integration.{" "}
          <SiteLink to="/integrations/all-integrations" className="font-semibold text-pine">
            See ITSM integrations
          </SiteLink>{" "}
          for supported platforms and what each one enables.
        </p>
        <p className="mt-3">
          Using a different ITSM platform?{" "}
          <SiteLink href={CONTACT_URL} className="font-semibold text-pine">
            Tell us which one.
          </SiteLink>{" "}
          We review new integrations based on customer demand.
        </p>
      </>
    ),
  },
  {
    id: "onboarding",
    question: "What does onboarding support include?",
    answer: (
      <>
        <p>
          Onboarding support gets Virima running in your environment and producing data. Our team works with yours to
          configure discovery, connect your ITSM platform, and build and map your first CIs.
        </p>
        <p className="mt-3">
          Business Pro includes three hours of professional consultation, and you can add more hours in add-on packs.
          Enterprise onboarding is scoped to your environment and quoted separately.
        </p>
      </>
    ),
  },
  {
    id: "trial",
    question: "Can we try Virima before we buy?",
    answer: (
      <p>
        Yes. Our free trial is a guided Proof of Value in your own environment.{" "}
        <SiteLink href={TRIAL_URL} className="font-semibold text-pine">
          Request Free Trial.
        </SiteLink>{" "}
        Want to see Virima first?{" "}
        <SiteLink href={DEMO_URL} className="font-semibold text-pine">
          Schedule Demo
        </SiteLink>{" "}
        with a product expert.
      </p>
    ),
  },
  {
    id: "module",
    question: "Can we buy a single module, such as ITAM or discovery?",
    answer: (
      <p>
        The Business Pro plan is only offered as a full package that includes Discovery, CMDB, ViVID™ service mapping
        and ITAM. Enterprise plans allow for some à la carte customization but Discovery, CMDB and ViVID are always
        included.
      </p>
    ),
  },
  {
    id: "on-prem",
    question: "Does Virima support on premise deployments and air-gapped environments?",
    answer: (
      <p>
        Virima's private hosting and on-prem deployment options are built for isolated and highly restricted Enterprise
        environments. For fully air-gapped deployments with no external connectivity, our team will work with you
        directly to confirm configuration requirements.
      </p>
    ),
  },
  {
    id: "discovery-app",
    question: "What is a Discovery App installation?",
    answer: (
      <>
        <p>
          The Discovery App runs agentless discovery across your on-premises and cloud environments. It also collects
          scan data from Virima Discovery agents.
        </p>
        <p className="mt-3">
          You install each Discovery App on a Windows server you own and control. Your discovery credentials are
          encrypted and stay on that server, inside your environment. The app sends scan data securely to the Virima
          cloud, where it is processed into your Virima instance.
        </p>
        <p className="mt-3">
          Discovery App installations are included at no charge. Business Pro includes three, which covers most small
          and midsize environments. Enterprise includes unlimited installations for large or highly segmented networks.
        </p>
        <p className="mt-3">
          <SiteLink href={CONTACT_URL} className="font-semibold text-pine">
            Talk to us
          </SiteLink>{" "}
          about your network layout and scan frequency. We'll recommend how many Discovery Apps you need.
        </p>
      </>
    ),
  },
  {
    id: "itsm",
    question: "Are ITSM integrations included in the Business Pro plan?",
    answer: (
      <>
        <p>
          Yes. Both plans include our out-of-the-box ITSM integrations, with bidirectional sync for popular ITSM
          platforms including ServiceNow, Ivanti, Halo, Xurrent, Jira Service Management, TeamDynamix, and Hornbill.
        </p>
        <p className="mt-3">
          Virima sends CI and relationship data to your ITSM platform. Your incident and change records flow back into
          Virima, where they power the ViVID™ Service Mapping overlays.
        </p>
        <p className="mt-3">
          Using a different ITSM platform?{" "}
          <SiteLink href={CONTACT_URL} className="font-semibold text-pine">
            Tell us which one.
          </SiteLink>{" "}
          We review new integrations based on customer demand. You can also build your own integration with our REST
          API.
        </p>
      </>
    ),
  },
  {
    id: "reseller",
    question: "Can we buy through a reseller?",
    answer: (
      <>
        <p>
          Yes. Virima works with solution partners, distributors and resellers across North America, Europe, Australia
          and New Zealand, and Africa and the Middle East.{" "}
          <SiteLink href={PARTNERS_URL} className="font-semibold text-pine">
            See our partners
          </SiteLink>{" "}
          to find one near you.
        </p>
        <p className="mt-3">
          Interested in becoming a Virima partner?{" "}
          <SiteLink href={PARTNERS_URL} className="font-semibold text-pine">
            Join Partners Program
          </SiteLink>
        </p>
      </>
    ),
  },
  {
    id: "implementation",
    question: "How long does implementation take?",
    answer: (
      <p>
        Most customers see meaningful discovery results and relationship maps within their initial 60-minute onboarding
        session. Full production deployment depends on environment size and complexity. The good news is we have the
        team to help you realize value quickly.{" "}
        <SiteLink href={DEMO_URL} className="font-semibold text-pine">
          Schedule Demo
        </SiteLink>{" "}
        to scope an implementation plan for your environment.
      </p>
    ),
  },
];
