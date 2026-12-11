// Homepage FAQ — single source for the visible accordion (home-client.tsx) and
// the FAQPage JSON-LD (app/page.tsx). Plain module (no "use client") so the
// server page can import it. Keep answers factual: they are quoted by search
// and AI answer engines.
export interface HomeFaq {
  q: string
  a: string
}

export const HOME_FAQ: readonly HomeFaq[] = [
  {
    q: "What is Firmity?",
    a: "Firmity is a cloud-based Computerised Maintenance Management System (CMMS) built for facility and property management teams. It centralises planned preventive maintenance, asset tracking, complaint management, inventory, staff attendance, and visitor management into a single platform.",
  },
  {
    q: "How long does it take to go live?",
    a: "Most clients are fully operational within 1–2 weeks. We handle data migration, system configuration, and user onboarding as part of every deployment — no extra fees.",
  },
  {
    q: "Does Firmity work on mobile?",
    a: "Yes. Firmity is fully responsive web app and available as an Android application and Apple iOS app. Technicians can log tasks, scan QR codes, check in, and update work orders from any smartphone — online or offline.",
  },
  {
    q: "Can Firmity manage multiple sites or buildings?",
    a: "Absolutely. Firmity is built for multi-site operations. Each location has its own asset registry, maintenance schedule, staff roster, and visitor log — all visible from a single management dashboard.",
  },
  {
    q: "Is my data secure?",
    a: "Yes. Firmity is DPDP certified and ISO 27001 certified. All data is encrypted at rest and in transit using AES-256 and TLS 1.2 or higher, with daily backups, role-based access control, and a 99.9% uptime SLA.",
  },
  {
    q: "Is Firmity DPDP certified?",
    a: "Yes. Firmity is DPDP certified, meaning it meets India's Digital Personal Data Protection Act framework for handling personal data. Every form shows a clear privacy notice, optional marketing consent is kept separate and never pre-ticked, consent can be withdrawn in one step, access, correction and erasure requests are answered within 30 days, and a named Data Protection Officer is reachable at dpo@ufirm.in.",
  },
  {
    q: "Where is my data stored, and is it ever sent abroad?",
    a: "Firmity hosts data in India by default. Personal data is transferred outside India only to a country the Central Government has not restricted under Section 16 of the DPDP Act, and only under written terms that protect it.",
  },
  {
    q: "Does Firmity sell my data or use it for automated decisions?",
    a: "No. Firmity does not sell personal data and does not make decisions with legal effect on you based solely on automated processing. Biometric data, such as the face templates used for attendance, is collected only with written consent, is encrypted, and is never sold or used for profiling.",
  },
  {
    q: "How do I withdraw consent, or ask for my data to be corrected or erased?",
    a: "Withdraw marketing consent at firmity.in/unsubscribe, or use the Your Data Rights form at firmity.in/data-rights to ask for access, correction or erasure, or to nominate someone to act for you. Firmity acknowledges requests within 7 days and responds within 30 days. You can also write to dpo@ufirm.in.",
  },
  {
    q: "Who is Firmity's Data Protection Officer?",
    a: "Sanjeev Kumar is Firmity's Grievance Officer and Data Protection Officer at Ufirm Technologies Private Limited, Sector-63, Noida. Reach the DPO at dpo@ufirm.in, Monday to Friday, 10:00 to 18:00 IST.",
  },
  {
    q: "What happens to our data if we stop using Firmity?",
    a: "Customers keep ownership of the operational, employee, attendance and visitor data they put into Firmity. After termination Firmity deletes or anonymises customer data unless you instruct otherwise in writing or the law requires it to be kept, and copies in encrypted backups expire within 90 days of deletion from production.",
  },
  {
    q: "What does Firmity do if there is a data breach?",
    a: "Firmity reports a personal data breach to the Data Protection Board of India and to affected people without delay, cooperates with CERT-In, and notifies customers within 24 hours.",
  },
  {
    q: "What integrations does Firmity support?",
    a: "Firmity integrates with access control systems, IoT sensors, accounting tools, HR payroll platforms, and ERP systems via REST APIs and webhooks. Custom integrations are available on Enterprise plans.",
  },
  {
    q: "How is Firmity priced?",
    a: "Firmity provides clients with access to all of the automation modules and up to 100 users without additional cost.",
  },
]
