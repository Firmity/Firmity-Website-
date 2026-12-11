// Homepage "DPDP certified" trust section — sits directly above "Browse our
// latest resources". Server-safe (no hooks); it is rendered inside the client
// home page, which is fine.
//
// Copy rule: every claim here maps to something that exists in this codebase or
// that the company has confirmed (consent notices, unticked marketing box,
// one-step withdrawal, rights portal with a 30-day response, a named DPO,
// hashed IPs, private storage for ID documents, encryption, ISO 27001). Nothing
// here names a certifying body, a date or a certificate number, because none was
// supplied. Add those here only once they are confirmed.
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  BadgeCheck,
  FileCheck2,
  KeyRound,
  Lock,
  MailCheck,
  ScrollText,
  UserCheck,
  type LucideIcon,
} from "lucide-react"

const PILLARS: { Icon: LucideIcon; title: string; body: string }[] = [
  {
    Icon: ScrollText,
    title: "Clear notice, real choice",
    body:
      "Every form tells you what we collect and why before you submit. Marketing is a separate, optional tick box that is never pre-ticked, and you can still send an enquiry without it.",
  },
  {
    Icon: MailCheck,
    title: "Withdraw consent in one step",
    body:
      "Change your mind at any time from the Withdraw Consent page. Your address goes on a suppression list straight away and our team is alerted to stop email and WhatsApp marketing.",
  },
  {
    Icon: UserCheck,
    title: "Your rights, with a deadline",
    body:
      "Ask for access, correction or erasure, nominate someone to act for you, or make a complaint through the Your Data Rights page. Requests are tracked and answered within 30 days.",
  },
  {
    Icon: KeyRound,
    title: "A named Data Protection Officer",
    body:
      "Privacy questions and grievances go to a dedicated inbox, dpo@ufirm.in, handled by a person who is accountable for them, not a general sales queue.",
  },
  {
    Icon: Lock,
    title: "Protected at every layer",
    body:
      "Data is encrypted in transit (TLS 1.2 or higher) and at rest (AES-256), access is role-based, identity documents sit in private storage, and visitor IP addresses are stored only as one-way hashes.",
  },
  {
    Icon: FileCheck2,
    title: "Records we can prove",
    body:
      "Each consent is logged with the notice version you saw. Retention periods are defined, and data is deleted when it is no longer needed, as set out in our Privacy Policy.",
  },
]

const linkBtn =
  "inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-[13px] font-semibold transition-colors"

export function DpdpCertificationSection() {
  return (
    // id is the target of the footer badge link ("/#dpdp-certified"). scroll-mt-16
    // matches the 64px navbar (see NAV_HEIGHT in navigation.tsx).
    <section id="dpdp-certified" aria-labelledby="dpdp-heading" className="bg-[#eef3f9] py-12 lg:py-16 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-14 items-start">
          {/* Left: badge + promise + actions */}
          <div className="lg:sticky lg:top-24">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-6 h-px bg-[#2b6cb0]" />
              <span className="text-[#2b6cb0] text-[10px] font-semibold tracking-[0.2em] uppercase">
                Trust &amp; Compliance
              </span>
            </div>
            <div className="flex items-center gap-5 mb-5">
              <Image
                src="/images/dpdp-certification.png"
                alt="DPDP Certified: Digital Personal Data Protection certification badge"
                width={442}
                height={415}
                sizes="112px"
                className="h-auto w-[96px] sm:w-[112px] flex-shrink-0"
              />
              <h2
                id="dpdp-heading"
                className="font-serif text-[clamp(1.6rem,4vw,2.6rem)] font-light leading-[1.15] text-[#114dac] tracking-tight"
              >
                Firmity is DPDP certified
              </h2>
            </div>
            <p className="text-[13.5px] font-light leading-[1.85] text-[#000000] max-w-[520px] mb-3">
              Your facility data, your team&apos;s details and your enquiries are personal data, and India&apos;s Digital
              Personal Data Protection Act expects it to be handled with care. Firmity is DPDP certified, and we build
              that care into how we collect, store and delete data.
            </p>
            <p className="text-[13.5px] font-light leading-[1.85] text-[#000000] max-w-[520px] mb-6">
              We also hold ISO 27001 certification, so the controls behind your data are independently audited as well as
              promised.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link href="/privacy" className={`${linkBtn} bg-[#114dac] hover:bg-[#0e3e8a] text-white`}>
                Read our Privacy Policy <ArrowRight size={14} />
              </Link>
              <Link
                href="/data-rights"
                className={`${linkBtn} border border-[#114dac] text-[#114dac] hover:bg-[#114dac] hover:text-white`}
              >
                Your Data Rights
              </Link>
            </div>
            <p className="mt-4 flex items-center gap-2 text-[12px] font-light text-[#000000]">
              <BadgeCheck size={14} className="text-[#2b6cb0] flex-shrink-0" aria-hidden="true" />
              Questions about your data? Write to{" "}
              <a href="mailto:dpo@ufirm.in" className="font-medium text-[#114dac] hover:underline">
                dpo@ufirm.in
              </a>
            </p>
          </div>

          {/* Right: how we protect data */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PILLARS.map(({ Icon, title, body }) => (
              <li
                key={title}
                className="bg-white rounded-[4px] border border-[#dbe5f0] shadow-[0_1px_3px_rgba(0,0,0,0.06)] p-5"
              >
                <div className="w-9 h-9 rounded-full bg-[#114dac]/10 flex items-center justify-center mb-3">
                  <Icon size={17} strokeWidth={1.6} className="text-[#114dac]" aria-hidden="true" />
                </div>
                <h3 className="text-[14.5px] font-semibold text-[#114dac] mb-1.5">{title}</h3>
                <p className="text-[12.5px] font-light leading-[1.75] text-[#000000]">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
