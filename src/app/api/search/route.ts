// Site search (2026-09-04) — the navbar's search box (src/components/navigation.tsx)
// used to submit to /search?q=... with no results route behind it (UI parity
// with the Planon reference nav only). This is the real backend for that:
// GET /api/search?q=<term> returns matching marketing pages + published blog
// posts, consumed by src/app/search/page.tsx.
//
// Two sources, merged:
// 1. STATIC_PAGES — hand-maintained index of marketing/feature pages. There's
//    no sitemap-driven auto-index because most of these pages don't expose a
//    machine-readable title/description at build time; add an entry here when
//    a new public page is added (same manual-sync tradeoff as sitemap.ts).
// 2. Published blog posts, fetched server-side via listPublished() (server-only
//    Supabase read, same lib the /blog index page and /api/blog/latest use) —
//    matched against title/subtitle/meta_description/category so the whole
//    blog is searchable, not just the latest 4 posts.
//
// Matching is a simple case-insensitive substring match (no fuzzy/ranking
// beyond "pages first, then posts") — deliberately simple, same class of
// search Planon's own reference site runs (a keyword index, not full-text
// relevance scoring). Revisit only if search quality becomes a real complaint.
import { NextResponse } from "next/server";
import { listPublished } from "@/src/lib/blog";

// Reads the query string per request, so it can never be ISR — a `revalidate`
// export here only made the build try (and fail) to prerender it, logging a
// DYNAMIC_SERVER_USAGE error. Declare it dynamic explicitly instead.
export const dynamic = "force-dynamic";

export interface SearchResult {
  title: string;
  url: string;
  description: string;
}

const STATIC_PAGES: SearchResult[] = [
  { title: "Firmity — Facility Management & CMMS Software", url: "/", description: "Cloud-based facility management software for maintenance, assets, visitors, staff, and compliance." },
  { title: "Features", url: "/features", description: "Every Firmity module in detail — task automation, assets, complaints, inventory, visitors, staff, payroll, and expenses." },
  { title: "Resources", url: "/resources", description: "Guides, brochures, and downloadable resources for facility management teams." },
  { title: "Blog", url: "/blog", description: "Ideas, guides, and case studies for teams that run buildings better." },
  { title: "Contact Us", url: "/contact", description: "Schedule a demo, request a callback, or ask a question — our team replies within 24 hours." },
  { title: "Facility Management for Manufacturing Plants", url: "/industries/manufacturing", description: "Facility management for manufacturing plants — breakdown management, PPM scheduling, and compliance records." },
  { title: "Facility Management for Schools & Campuses", url: "/industries/educational", description: "Facility management for schools and campuses — help desk, hostel records, visitor management, and staff attendance." },
  { title: "Hospital Maintenance & Facility Management Software", url: "/industries/healthcare", description: "Preventive maintenance, equipment records, help desk, visitors and staff attendance for hospitals and healthcare campuses." },
  { title: "Security & Compliance", url: "/security", description: "DPDP certified and ISO 27001 certified: encryption, hosting in India, backups, access control and how to reach the Data Protection Officer." },
  { title: "Facility Management for Residential Societies", url: "/industries/residential", description: "Facility management for residential societies — gate and visitor logs, complaints, and common-area maintenance." },
  { title: "Facility Task Automation", url: "/facility-task-automation", description: "Schedule and auto-trigger PPM cycles. Extend asset lifespan through intelligent, timely interventions." },
  { title: "Asset Management", url: "/assets-spares-automation", description: "Live asset registry with lifecycle alerts, AMC tracking, and warranty expiry notifications." },
  { title: "Complaint Management", url: "/complaint-helpdesk-automation", description: "QR-based ticket raising from any location, assigned and tracked with a full audit trail." },
  { title: "Inventory & Vendor Management", url: "/inventory-vendor-automation-erp", description: "Stock tracking, auto-reorder triggers, and vendor workflows — purchase to delivery in one place." },
  { title: "Visitor Management", url: "/visitor-management-automation", description: "Digital gate entries, host approvals, and badge printing — contactless and fully audit-ready." },
  { title: "Staff Attendance", url: "/employee-management-automation", description: "Face-recognition attendance, shift scheduling, and real-time presence tracking across all sites." },
  { title: "CAFM Software", url: "/cafm-software", description: "What CAFM software (computer aided facility management) is, what it does, and how Firmity's CAFM platform works." },
  // 8 pillar pages added 2026-09-30, from the SEO tracker spreadsheet.
  { title: "CMMS Software for Maintenance Management", url: "/cmms-software", description: "Manage work orders, preventive maintenance, assets, and inventory with Firmity CMMS software." },
  { title: "ERP Software for Business Management", url: "/erp-software", description: "Manage assets, maintenance, inventory, employees, expenses, and compliance with Firmity ERP software." },
  { title: "Asset Management Software", url: "/asset-management-software", description: "Track asset records, locations, maintenance, and lifecycle details with Firmity asset management software." },
  { title: "Complaint Management Software", url: "/complaint-management-software", description: "Track complaints, assign tasks, and monitor resolution status with Firmity complaint management software." },
  { title: "Visitor Management Software", url: "/visitor-management-software", description: "Manage check-ins, approvals, and visitor records with Firmity visitor management software." },
  { title: "Employee Management Software", url: "/employee-management-software", description: "Manage employee records, attendance, tasks, and payroll with Firmity employee management software." },
  { title: "Payroll Management Software", url: "/payroll-management-software", description: "Manage employee payroll, attendance, and salary records with Firmity payroll management software." },
  { title: "Inventory Management Software", url: "/inventory-management-software", description: "Track stock, spare parts, purchases, and usage with Firmity inventory management software." },
  { title: "Privacy Policy", url: "/privacy", description: "How Firmity and UFIRM Technologies collect, use, and protect your data." },
  { title: "Terms & Conditions", url: "/terms", description: "The terms and conditions governing your use of the Firmity facility management platform." },
];

function matches(haystack: string, needleLower: string): boolean {
  return haystack.toLowerCase().includes(needleLower);
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const qRaw = searchParams.get("q") ?? "";
    const q = qRaw.trim().toLowerCase();
    if (!q) return NextResponse.json([]);

    const pageResults = STATIC_PAGES.filter((p) => matches(p.title, q) || matches(p.description, q));

    let blogResults: SearchResult[] = [];
    try {
      const posts = await listPublished();
      blogResults = posts
        .filter((p) => {
          // FAQ q/a text wasn't part of the haystack before (2026-09-24 fix,
          // per request: "when i search for something, it doesn't search in
          // faqs even if faqs have the results") — a post whose FAQ answers
          // the query but whose title/subtitle/description/category don't
          // mention the term was simply invisible to search.
          const faqText = (p.faqs ?? []).map((f) => `${f.q} ${f.a}`).join(" ");
          return matches(`${p.title} ${p.subtitle ?? ""} ${p.meta_description ?? ""} ${p.category ?? ""} ${faqText}`, q);
        })
        .map((p) => ({
          title: p.title,
          url: `/blog/${p.slug}`,
          description: p.meta_description || p.subtitle || "",
        }));
    } catch (err) {
      // Blog DB unreachable — degrade to page-only results rather than 500ing
      // the whole search (same fail-open pattern as getPageSeo in seo-store.ts).
      console.error("[SEARCH_BLOG_ERR]", err);
    }

    const results: SearchResult[] = [...pageResults, ...blogResults].slice(0, 50);
    return NextResponse.json(results);
  } catch (err) {
    console.error("[SEARCH_ERR]", err);
    return NextResponse.json([], { status: 500 });
  }
}
