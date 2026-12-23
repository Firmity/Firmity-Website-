// Code-defined pages that reuse the page-builder renderer (blocks, breadcrumbs, JSON-LD, SEO) but live at
// fixed URLs of their own: /security, /industries, /industries/healthcare. Content is plain data below, so a
// developer edits copy here; nothing touches the database, so these pages can never be broken by Supabase.
//
// Copy rule (same as the DPDP section): every claim on these pages is one the site already makes elsewhere
// (privacy policy, homepage FAQs, DPDP section) or one the company confirmed. No certifying body, date or
// certificate number is named because none was supplied, and SOC 2 is not claimed.
import { EMPTY_SETTINGS, normalizeBlocks, type PageSettings } from "@/src/lib/page-blocks"
import type { SitePage } from "@/src/lib/site-pages"

// Bump when a page's content really changes: it feeds dateModified in the JSON-LD.
const CONTENT_DATE = "2026-12-11T00:00:00.000Z"

export interface StaticPageDef {
  /** Public path without leading slash, e.g. "security" or "industries/healthcare". */
  slug: string
  title: string
  settings: Partial<PageSettings>
  blocks: { type: string; data: Record<string, unknown> }[]
}

/** Builds a SitePage-shaped object (kind "footer" resolves to "/<slug>" in pagePath) from a definition. */
export function buildStaticPage(def: StaticPageDef): SitePage {
  const blocks = normalizeBlocks(
    def.blocks.map((b, i) => ({ id: `s${i + 1}-${def.slug.replace(/[^a-z0-9]/g, "")}`.slice(0, 40), type: b.type, data: b.data })),
    (html) => html, // static, developer-authored markup: nothing to sanitise
  )
  return {
    id: `static-${def.slug}`,
    kind: "footer",
    slug: def.slug,
    title: def.title,
    status: "published",
    blocks,
    settings: { ...EMPTY_SETTINGS, ...def.settings },
    footer_label: null,
    published_at: CONTENT_DATE,
    created_at: CONTENT_DATE,
    updated_at: CONTENT_DATE,
  }
}

// ── /security ────────────────────────────────────────────────────────────────────────────────────

export const SECURITY_PAGE = buildStaticPage({
  slug: "security",
  title: "Security & Compliance",
  settings: {
    seo_title: "Security & Compliance: DPDP and ISO 27001",
    meta_description:
      "Firmity is DPDP certified and ISO 27001 certified. See how data is encrypted, hosted in India, backed up, access-controlled and deleted when you leave.",
    keywords: ["Firmity security", "DPDP certified CMMS", "ISO 27001 facility management software", "CMMS data security India"],
    schema_type: "WebPage",
    breadcrumb_label: "Security & Compliance",
  },
  blocks: [
    {
      type: "hero",
      data: {
        layout: "centered",
        eyebrow: "Trust & Compliance",
        heading: "Security and compliance at Firmity",
        body:
          "Firmity is DPDP certified and ISO 27001 certified. Data is encrypted in transit and at rest, hosted in India by default, backed up daily and protected by role-based access. A named Data Protection Officer is accountable for your questions.",
        cta_label: "Ask the Data Protection Officer",
        cta_href: "mailto:dpo@ufirm.in",
        cta2_label: "Read the Privacy Policy",
        cta2_href: "/privacy",
      },
    },
    {
      type: "features",
      data: {
        heading: "How your data is protected",
        intro: "The controls behind the certifications, in plain terms.",
        style: "cards",
        columns: "3",
        bg: "grey",
        items: [
          { title: "Encryption", body: "Data is encrypted in transit with TLS 1.2 or higher and at rest with AES-256." },
          { title: "Access control", body: "Role-based access means people see and change only what their role allows. Identity documents sit in private storage." },
          { title: "Backups and uptime", body: "Daily backups and a 99.9% uptime SLA. Backup copies expire within 90 days of data being deleted from production." },
          { title: "Hosted in India", body: "Firmity hosts data in India by default. Personal data leaves India only for a country the Central Government has not restricted, under written terms that protect it." },
          { title: "Biometric data", body: "Face templates used for attendance are collected only with written consent, encrypted, and never sold or used for profiling." },
          { title: "Privacy-safe logs", body: "Visitor IP addresses are stored only as one-way hashes, and every consent is logged with the version of the notice that was shown." },
        ],
      },
    },
    {
      type: "features",
      data: {
        heading: "Certifications and compliance",
        style: "plain",
        columns: "2",
        items: [
          {
            title: "DPDP certified",
            body:
              "Firmity meets India's Digital Personal Data Protection Act framework: clear notices on every form, optional marketing consent that is never pre-ticked, one-step withdrawal, and rights requests answered within 30 days.",
          },
          {
            title: "ISO 27001 certified",
            body: "The controls that protect your data are independently audited under the ISO 27001 information security standard, not just promised.",
          },
        ],
      },
    },
    {
      type: "features",
      data: {
        heading: "You stay in control of your data",
        style: "numbered",
        columns: "3",
        bg: "tint",
        items: [
          { title: "You own it", body: "Customers keep ownership of the operational, employee, attendance and visitor data they put into Firmity." },
          { title: "Never sold", body: "Firmity does not sell personal data and makes no decisions with legal effect based solely on automated processing." },
          { title: "Clean exit", body: "After termination Firmity deletes or anonymises customer data unless you instruct otherwise in writing or the law requires it to be kept." },
        ],
      },
    },
    {
      type: "faq",
      data: {
        heading: "Security questions buyers ask",
        items: [
          { q: "Is Firmity DPDP certified?", a: "Yes. Firmity is DPDP certified. Every form shows a privacy notice, optional marketing consent is separate and never pre-ticked, consent can be withdrawn in one step, and access, correction and erasure requests are answered within 30 days." },
          { q: "Is Firmity ISO 27001 certified?", a: "Yes. Firmity is ISO 27001 certified." },
          { q: "How is data encrypted?", a: "In transit with TLS 1.2 or higher and at rest with AES-256." },
          { q: "Where is my data stored?", a: "Firmity hosts data in India by default. Personal data is transferred outside India only to a country the Central Government has not restricted under Section 16 of the DPDP Act, and only under written terms that protect it." },
          { q: "What happens if there is a data breach?", a: "Firmity reports a personal data breach to the Data Protection Board of India and to affected people without delay, cooperates with CERT-In, and notifies customers within 24 hours." },
          { q: "Who do I contact about my data?", a: "Sanjeev Kumar is Firmity's Grievance Officer and Data Protection Officer at Ufirm Technologies Private Limited, Sector-63, Noida. Write to dpo@ufirm.in, Monday to Friday, 10:00 to 18:00 IST. You can also use the Your Data Rights form at firmity.in/data-rights." },
        ],
      },
    },
    {
      type: "cta",
      data: {
        style: "brand",
        heading: "Doing vendor due diligence?",
        body: "Send your security questionnaire to our Data Protection Officer, or book a walkthrough and we will answer it with you.",
        cta_label: "Email dpo@ufirm.in",
        cta_href: "mailto:dpo@ufirm.in",
        cta2_label: "Book a walkthrough",
        cta2_href: "/contact",
      },
    },
  ],
})

// ── /industries/healthcare ───────────────────────────────────────────────────────────────────────

export const HEALTHCARE_PAGE = buildStaticPage({
  slug: "industries/healthcare",
  title: "Facility Management Software for Hospitals",
  settings: {
    seo_title: "Hospital Maintenance & Facility Management Software",
    meta_description:
      "Firmity gives hospitals one platform for preventive maintenance, equipment records, help desk, visitors and staff attendance, so upkeep is scheduled and documented.",
    keywords: ["hospital maintenance software", "hospital facility management software India", "hospital equipment maintenance CMMS", "healthcare CMMS India"],
    schema_type: "Service",
    breadcrumb_label: "Healthcare",
    breadcrumb_trail: [{ label: "Industries", href: "/industries" }],
  },
  blocks: [
    {
      type: "hero",
      data: {
        layout: "centered",
        eyebrow: "Industries · Healthcare",
        heading: "Hospital maintenance software that keeps equipment upkeep on schedule",
        body:
          "Firmity is a cloud CMMS for hospitals and healthcare campuses in India. It schedules preventive maintenance, keeps every asset's service history and AMC and warranty dates in one register, and runs the help desk, visitor and staff-attendance work around it.",
        cta_label: "Book a walkthrough",
        cta_href: "/contact",
        cta2_label: "See the CMMS",
        cta2_href: "/cmms-software",
      },
    },
    {
      type: "text",
      data: {
        heading: "Why hospitals need more than a spreadsheet",
        width: "narrow",
        body:
          "<p>Hospitals run on equipment that cannot be allowed to fail, across buildings that never close. Accreditation bodies such as NABH look at how that equipment is maintained and whether it is documented. When schedules live in spreadsheets and service history lives in people's heads, work is missed and records are hard to produce.</p><p>Firmity puts planned maintenance, asset records and complaints in one system, so the work is assigned, tracked to completion and kept on record.</p>",
      },
    },
    {
      type: "features",
      data: {
        heading: "What Firmity covers for a hospital",
        style: "cards",
        columns: "3",
        bg: "grey",
        items: [
          { title: "Preventive maintenance", body: "Schedule recurring maintenance for plant and building equipment, assign it to technicians and track it to completion.", href: "/cmms-software" },
          { title: "Asset and equipment records", body: "One register per asset with location, service history and AMC and warranty dates, with QR tagging for quick lookup.", href: "/asset-management-software" },
          { title: "Help desk and breakdowns", body: "Raise a ticket from any ward or floor by QR code, assign it, and follow it with a full audit trail.", href: "/complaint-management-software" },
          { title: "Spares and stores", body: "Track spare parts and consumables with reorder alerts so a repair is not held up waiting for a part.", href: "/inventory-management-software" },
          { title: "Visitor management", body: "Digital gate entries, host approvals and passes with an audit-ready log.", href: "/visitor-management-software" },
          { title: "Staff attendance", body: "Face-recognition attendance, shifts and real-time presence for facility, housekeeping and security staff across sites.", href: "/employee-management-software" },
        ],
      },
    },
    {
      type: "features",
      data: {
        heading: "Up and running quickly",
        style: "numbered",
        columns: "3",
        items: [
          { title: "We set it up", body: "Firmity handles data migration, configuration and user onboarding as part of every deployment." },
          { title: "Your teams use it", body: "Technicians log tasks, scan QR codes and update work orders from any smartphone, online or offline." },
          { title: "Go live in 1-2 weeks", body: "Most clients are fully operational within one to two weeks." },
        ],
      },
    },
    {
      type: "faq",
      data: {
        heading: "Hospital facility management FAQs",
        items: [
          { q: "Can Firmity manage preventive maintenance for hospital equipment?", a: "Yes. You schedule recurring maintenance, assign it to technicians and track completion. Each asset keeps its service history and AMC and warranty dates in one record." },
          { q: "Does it work across several buildings or hospitals?", a: "Yes. Firmity is built for multi-site operations: each location has its own asset registry, maintenance schedule, staff roster and visitor log, visible from one dashboard." },
          { q: "How long does it take to go live?", a: "Most clients are fully operational within 1 to 2 weeks. Data migration, configuration and onboarding are included." },
          { q: "Is Firmity secure?", a: "Firmity is DPDP certified and ISO 27001 certified, with data encrypted in transit and at rest. See the security page for details." },
        ],
      },
    },
    {
      type: "cta",
      data: {
        style: "brand",
        heading: "See Firmity running a hospital's maintenance",
        body: "Book a walkthrough, or start with a free AI facility health survey of your building.",
        cta_label: "Book a walkthrough",
        cta_href: "/contact",
        cta2_label: "Free facility survey",
        cta2_href: "/facility-survey",
      },
    },
  ],
})

// ── /industries (hub) ────────────────────────────────────────────────────────────────────────────

export const INDUSTRIES_PAGE = buildStaticPage({
  slug: "industries",
  title: "Industries We Serve",
  settings: {
    seo_title: "Facility Management Software by Industry",
    meta_description:
      "Firmity facility management and CMMS software for manufacturing plants, schools and campuses, residential societies and hospitals across India.",
    keywords: ["facility management software by industry", "CMMS for manufacturing", "campus facility management", "residential society software", "hospital CMMS"],
    schema_type: "WebPage",
    breadcrumb_label: "Industries",
  },
  blocks: [
    {
      type: "hero",
      data: {
        layout: "centered",
        eyebrow: "Industries",
        heading: "Facility management software for every kind of site",
        body:
          "Firmity runs preventive maintenance, assets, help desk, visitors and staff attendance for manufacturing plants, schools and campuses, residential societies and hospitals across India.",
        cta_label: "Book a walkthrough",
        cta_href: "/contact",
      },
    },
    {
      type: "cards",
      data: {
        heading: "Choose your industry",
        columns: "2",
        bg: "grey",
        items: [
          { kicker: "Manufacturing", title: "Manufacturing plants", body: "Keep production equipment on a maintenance schedule, track breakdowns and spares, and cut unplanned downtime.", href: "/industries/manufacturing", cta: "See manufacturing" },
          { kicker: "Education", title: "Schools and campuses", body: "Run campus help desk, visitor entry, staff attendance and upkeep across buildings from one place.", href: "/industries/educational", cta: "See education" },
          { kicker: "Residential", title: "Residential societies", body: "Handle resident complaints, gate and visitor logs, and common-area maintenance with a clear audit trail.", href: "/industries/residential", cta: "See residential" },
          { kicker: "Healthcare", title: "Hospitals", body: "Schedule equipment maintenance, keep asset and AMC records in one register, and run the help desk around it.", href: "/industries/healthcare", cta: "See healthcare" },
        ],
      },
    },
    {
      type: "cta",
      data: {
        style: "brand",
        heading: "Not sure which fits?",
        body: "Tell us about your site and we will show you the modules that matter for it.",
        cta_label: "Book a walkthrough",
        cta_href: "/contact",
        cta2_label: "Explore all features",
        cta2_href: "/features",
      },
    },
  ],
})
