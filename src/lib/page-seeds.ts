// Starting content for the nine footer pages — copied from the hand-coded pages these slots had before the
// page builder (2026-12-11), so "Start from the current page" in the Studio gives editors the real text
// to edit rather than a blank canvas. One-off data: edit freely, it is not regenerated.
import type { FooterSlug, PageBlock, PageSettings } from "@/src/lib/page-blocks"

export interface FooterSeed {
  title: string
  settings: PageSettings
  blocks: PageBlock[]
}

export const FOOTER_SEEDS: Record<FooterSlug, FooterSeed> = {
 "cafm-software": {
  "title": "CAFM Software",
  "settings": {
   "seo_title": "CAFM Software for Multi-Site Facility Teams",
   "meta_description": "Firmity's CAFM software gives facility teams one live system for maintenance, assets, compliance, and space management across every site. Book a walkthrough.",
   "keywords": [
    "CAFM software",
    "computer aided facility management",
    "CAFM system"
   ],
   "og_image": "",
   "og_image_alt": "",
   "noindex": false,
   "schema_type": "Service",
   "breadcrumb_label": "CAFM Software",
   "breadcrumb_trail": [],
   "updated_on": ""
  },
  "blocks": [
   {
    "id": "s-cafm-softwar-1",
    "type": "hero",
    "data": {
     "layout": "split",
     "eyebrow": "",
     "heading": "CAFM software built to run every building you own.",
     "body": "Firmity's CAFM software replaces the spreadsheets, WhatsApp threads, and paper registers facility teams use today with one live record of every asset, task, ticket, and certificate — across every site.",
     "image": "",
     "image_alt": "",
     "cta_label": "Book a walkthrough",
     "cta_href": "#contact",
     "cta2_label": "See what it does",
     "cta2_href": "#modules",
     "note": "Trusted by facility teams in manufacturing, education, and residential estates across India.",
     "anchor": ""
    }
   },
   {
    "id": "s-cafm-softwar-2",
    "type": "text",
    "data": {
     "heading": "",
     "body": "<p><strong>CAFM software</strong> — short for computer aided facility management software — gives facility teams one system to run buildings, assets, maintenance, and compliance, instead of spreadsheets, email threads, and paper logs. Firmity's CAFM software centralizes that day-to-day work so nothing gets missed, and gives management a live view of every site.</p>",
     "align": "left",
     "width": "narrow",
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-cafm-softwar-3",
    "type": "features",
    "data": {
     "heading": "What Firmity's CAFM software replaces",
     "intro": "A CAFM platform brings the functions facility teams usually run across six different tools and files into one shared system.",
     "style": "plain",
     "columns": "3",
     "items": [
      {
       "title": "Space & facility management",
       "body": "Track floors, rooms, and occupancy against a single facility record.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Preventive maintenance",
       "body": "Schedule and auto-assign PPM and corrective work before assets fail.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Asset lifecycle tracking",
       "body": "Follow every asset from purchase through service history to retirement.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Compliance & audit trail",
       "body": "Store certificates and inspection records where auditors can find them.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Vendor & inventory",
       "body": "Manage spares, consumables, and vendor performance in one ledger.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Reporting & SLA dashboards",
       "body": "See uptime, cost, and SLA performance live, per site or portfolio-wide.",
       "image": "",
       "image_alt": "",
       "href": ""
      }
     ],
     "bg": "white",
     "anchor": "modules"
    }
   },
   {
    "id": "s-cafm-softwar-4",
    "type": "compare",
    "data": {
     "heading": "What running facilities without it looks like",
     "left_title": "Without a CAFM system",
     "left_icon": "check",
     "left_items": [
      {
       "text": "Maintenance tracked in a shared Excel sheet, updated by memory"
      },
      {
       "text": "Complaints logged over calls and WhatsApp, easy to lose"
      },
      {
       "text": "Compliance certificates scattered across email and paper files"
      },
      {
       "text": "Every site reports separately — no single view for management"
      },
      {
       "text": "Breakdowns discovered after they've already happened"
      }
     ],
     "right_title": "With Firmity",
     "right_items": [
      {
       "text": "Every asset and task logged once, visible to the whole team"
      },
      {
       "text": "Tickets routed to the right technician the moment they're raised"
      },
      {
       "text": "Certificates and audit records stored against the asset itself"
      },
      {
       "text": "One dashboard across every building you manage"
      },
      {
       "text": "Preventive schedules catch problems before they become breakdowns"
      }
     ],
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-cafm-softwar-5",
    "type": "features",
    "data": {
     "heading": "How it works",
     "intro": "Four steps to move a site from spreadsheets to a live system.",
     "style": "numbered",
     "columns": "4",
     "items": [
      {
       "title": "Log assets & spaces",
       "body": "Every asset, floor, and room is entered once and becomes a shared record.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Set PPM schedules",
       "body": "Maintenance cycles run automatically and assign themselves to technicians.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Route tickets",
       "body": "Complaints and breakdowns go straight to the right person, with SLA timers running.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Report & audit",
       "body": "Compliance, cost, and uptime data roll up automatically, ready for any audit.",
       "image": "",
       "image_alt": "",
       "href": ""
      }
     ],
     "bg": "white",
     "anchor": "how"
    }
   },
   {
    "id": "s-cafm-softwar-6",
    "type": "table",
    "data": {
     "heading": "CAFM software vs CMMS",
     "intro": "The terms overlap. Here's where they typically differ, and where Firmity sits.",
     "header": "Capability | CMMS | CAFM",
     "rows": "Work orders & PPM | Core focus | Included\nAsset history | Core focus | Included\nSpace & occupancy | Rarely covered | Core focus\nCompliance & audit trail | Limited | Core focus\nVendor & inventory | Sometimes | Included",
     "bg": "white",
     "anchor": "compare"
    }
   },
   {
    "id": "s-cafm-softwar-7",
    "type": "text",
    "data": {
     "heading": "",
     "body": "<p>Firmity blends both, so an asset logged once shows up in maintenance history, compliance records, and reporting automatically. Read the full comparison with CMMS, IWMS, and EAM in our <a href=\"/blog/what-is-cafm-software\">CAFM software guide</a>.</p>",
     "align": "left",
     "width": "narrow",
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-cafm-softwar-8",
    "type": "features",
    "data": {
     "heading": "Why facility teams choose Firmity's CAFM software",
     "intro": "",
     "style": "plain",
     "columns": "2",
     "items": [
      {
       "title": "Fewer missed maintenance cycles",
       "body": "Every task is scheduled and tracked automatically, not chased over email.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Faster ticket resolution",
       "body": "Complaints route to the right technician the moment they're raised.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Audit-ready records",
       "body": "Certificates live against the asset, not scattered across folders.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Lower reactive costs",
       "body": "Problems get caught in preventive checks before they turn into breakdowns.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "One view, every site",
       "body": "Management sees every building without chasing separate spreadsheets.",
       "image": "",
       "image_alt": "",
       "href": ""
      }
     ],
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-cafm-softwar-9",
    "type": "text",
    "data": {
     "heading": "",
     "body": "<p>Every module — tasks, assets, tickets, inventory, visitors, attendance — shares the same data. Log an asset once, and it shows up in maintenance history, compliance records, and reporting automatically. Nothing re-entered by hand.</p>",
     "align": "left",
     "width": "narrow",
     "bg": "grey",
     "anchor": ""
    }
   },
   {
    "id": "s-cafm-softwar-10",
    "type": "cards",
    "data": {
     "heading": "Built for how your industry runs facilities",
     "intro": "",
     "columns": "3",
     "items": [
      {
       "kicker": "Manufacturing",
       "title": "Plants & factories",
       "body": "PPM scheduling, asset tracking, and breakdown management for production-critical equipment.",
       "href": "/industries/manufacturing",
       "cta": "See manufacturing"
      },
      {
       "kicker": "Educational",
       "title": "Campuses",
       "body": "Campus helpdesk, visitor management, and staff attendance in one system.",
       "href": "/industries/educational",
       "cta": "See educational"
      },
      {
       "kicker": "Residential",
       "title": "Estates & societies",
       "body": "Gate logs, resident complaints, and common area maintenance, tracked end to end.",
       "href": "/industries/residential",
       "cta": "See residential"
      }
     ],
     "bg": "white",
     "anchor": "industries"
    }
   },
   {
    "id": "s-cafm-softwar-11",
    "type": "faq",
    "data": {
     "heading": "FAQ: CAFM software common questions",
     "items": [
      {
       "q": "What is CAFM software?",
       "a": "CAFM software (computer aided facility management software) is a system that brings space management, maintenance scheduling, asset tracking, and compliance records into one platform, replacing spreadsheets and paper logs."
      },
      {
       "q": "Is CAFM software the same as a CMMS?",
       "a": "They overlap. A CMMS is usually maintenance-first — work orders and asset history. CAFM software is broader, adding space management, compliance, and workplace operations on top. Firmity's CAFM software covers both in one platform."
      },
      {
       "q": "Can Firmity's CAFM software handle multiple sites?",
       "a": "Yes. Every site reports into the same system, so management gets one dashboard across all buildings instead of chasing separate spreadsheets per location."
      },
      {
       "q": "How long does it take to set up?",
       "a": "Most teams start by logging assets and spaces, then switch on PPM scheduling and ticketing. Book a walkthrough and our team will scope a rollout plan for your sites."
      }
     ],
     "bg": "grey",
     "anchor": "faq"
    }
   },
   {
    "id": "s-cafm-softwar-12",
    "type": "contact",
    "data": {
     "anchor": "contact"
    }
   }
  ]
 },
 "cmms-software": {
  "title": "CMMS Software",
  "settings": {
   "seo_title": "CMMS Software for Maintenance Management",
   "meta_description": "Manage work orders, preventive maintenance, assets, inventory, and maintenance teams with Firmity CMMS software. Streamline maintenance operations today.",
   "keywords": [
    "CMMS software",
    "computerized maintenance management system",
    "maintenance management software"
   ],
   "og_image": "",
   "og_image_alt": "",
   "noindex": false,
   "schema_type": "Service",
   "breadcrumb_label": "CMMS Software",
   "breadcrumb_trail": [],
   "updated_on": ""
  },
  "blocks": [
   {
    "id": "s-cmms-softwar-1",
    "type": "hero",
    "data": {
     "layout": "split",
     "eyebrow": "",
     "heading": "CMMS software for maintenance teams that can't afford surprises.",
     "body": "Firmity's CMMS software helps you manage work orders, preventive maintenance, assets, inventory, and maintenance teams from one platform — so maintenance operations run on schedule, not on memory.",
     "image": "",
     "image_alt": "",
     "cta_label": "Book a walkthrough",
     "cta_href": "#contact",
     "cta2_label": "See what it does",
     "cta2_href": "#modules",
     "note": "Trusted by facility teams in manufacturing, education, and residential estates across India.",
     "anchor": ""
    }
   },
   {
    "id": "s-cmms-softwar-2",
    "type": "text",
    "data": {
     "heading": "",
     "body": "<p><strong>CMMS software</strong> — computerized maintenance management system software — gives maintenance teams a single record of every work order, asset, and preventive maintenance cycle. Firmity's CMMS software streamlines maintenance operations end to end, from scheduling PPM to closing out a work order with photo evidence attached.</p>",
     "align": "left",
     "width": "narrow",
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-cmms-softwar-3",
    "type": "features",
    "data": {
     "heading": "What Firmity's CMMS software covers",
     "intro": "Everything a maintenance team needs to run work orders and preventive maintenance without spreadsheets.",
     "style": "plain",
     "columns": "3",
     "items": [
      {
       "title": "Work order management",
       "body": "Raise, assign, and track work orders from creation through to sign-off, with a full audit trail on every job.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Preventive maintenance scheduling",
       "body": "Configure recurring PPM cycles by day, week, or month — the system auto-generates the next occurrence and flags overdue work.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "QR-based task execution",
       "body": "Technicians scan a location-based QR code to open the task, complete the checklist, and capture photo evidence on the spot.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Asset & spare parts tracking",
       "body": "Every asset carries its own service history, warranty, and linked spare parts, so maintenance decisions use real data.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Technician assignment & workload",
       "body": "Work is assigned to individual technicians by category, with reassignment and escalation when a job stalls.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Maintenance reports & dashboards",
       "body": "Track total, completed, overdue, and actionable work orders across every site from one dashboard, exportable to Excel or PDF.",
       "image": "",
       "image_alt": "",
       "href": ""
      }
     ],
     "bg": "white",
     "anchor": "modules"
    }
   },
   {
    "id": "s-cmms-softwar-4",
    "type": "compare",
    "data": {
     "heading": "What maintenance looks like without a CMMS",
     "left_title": "Without CMMS software",
     "left_icon": "check",
     "left_items": [
      {
       "text": "Maintenance schedules tracked in spreadsheets or a wall calendar"
      },
      {
       "text": "Work orders passed along verbally or over WhatsApp"
      },
      {
       "text": "No record of which asset was serviced, when, or by whom"
      },
      {
       "text": "Breakdowns discovered only after equipment has already failed"
      },
      {
       "text": "Spare parts usage never tied back to the asset it was used on"
      }
     ],
     "right_title": "With Firmity",
     "right_items": [
      {
       "text": "Every PPM cycle auto-scheduled and assigned without manual follow-up"
      },
      {
       "text": "Work orders logged, assigned, and tracked to closure with a timestamped trail"
      },
      {
       "text": "Full service history against each asset — dates, technicians, parts used"
      },
      {
       "text": "Preventive checks catch issues before they become breakdowns"
      },
      {
       "text": "Spare parts consumption linked directly to the asset and work order"
      }
     ],
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-cmms-softwar-5",
    "type": "features",
    "data": {
     "heading": "How it works",
     "intro": "Four steps to move maintenance from spreadsheets to a live system.",
     "style": "numbered",
     "columns": "4",
     "items": [
      {
       "title": "Set up assets & checklists",
       "body": "Log every asset once and configure the checklists and categories maintenance work will run against.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Schedule preventive maintenance",
       "body": "Define PPM frequency per asset or location — the system generates and assigns the next cycle automatically.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Execute with QR & mobile",
       "body": "Technicians scan the task QR, complete the checklist, and log remarks or photo evidence from the field.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Track, report & audit",
       "body": "Overdue work, actionable items, and completion history roll up into dashboards ready for any review.",
       "image": "",
       "image_alt": "",
       "href": ""
      }
     ],
     "bg": "white",
     "anchor": "how"
    }
   },
   {
    "id": "s-cmms-softwar-6",
    "type": "table",
    "data": {
     "heading": "CMMS software vs manual maintenance tracking",
     "intro": "Where a spreadsheet or paper log falls short, and where Firmity's CMMS software picks it up.",
     "header": "Capability | Manual tracking | Firmity CMMS",
     "rows": "Work order tracking | Spreadsheet or notebook | Logged, assigned, and timestamped\nPreventive maintenance | Manually scheduled, easy to miss | Auto-generated recurring cycles\nAsset service history | Scattered across files and memory | One record per asset, always current\nSpare parts usage | Untracked or reconciled later | Linked to the asset and work order\nMaintenance reporting | Manually compiled, delayed | Live dashboards, exportable anytime",
     "bg": "white",
     "anchor": "compare"
    }
   },
   {
    "id": "s-cmms-softwar-7",
    "type": "text",
    "data": {
     "heading": "",
     "body": "<p>Looking for the broader picture, including space and compliance management? See how CMMS compares to <a href=\"/cafm-software\">CAFM software</a> or go deeper on <a href=\"/assets-spares-automation\">asset & spares automation</a>.</p>",
     "align": "left",
     "width": "narrow",
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-cmms-softwar-8",
    "type": "features",
    "data": {
     "heading": "Why maintenance teams choose Firmity's CMMS software",
     "intro": "",
     "style": "plain",
     "columns": "2",
     "items": [
      {
       "title": "Fewer missed maintenance cycles",
       "body": "Preventive schedules run automatically instead of depending on someone remembering to check a calendar.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Faster response on breakdowns",
       "body": "Work orders route to the right technician immediately, with the asset's full history attached.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Real asset-level visibility",
       "body": "Every service, part, and inspection is logged against the asset it belongs to, not a shared spreadsheet.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Lower reactive maintenance cost",
       "body": "Catching issues in scheduled checks is consistently cheaper than fixing a failure after the fact.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Audit-ready maintenance records",
       "body": "Checklist responses, remarks, and photo evidence are retained automatically for every job.",
       "image": "",
       "image_alt": "",
       "href": ""
      }
     ],
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-cmms-softwar-9",
    "type": "text",
    "data": {
     "heading": "",
     "body": "<p>Work orders, assets, spare parts, and checklists share the same data. Log an asset once, and its service history, warranty, and linked spares stay current automatically — nothing re-entered by hand.</p>",
     "align": "left",
     "width": "narrow",
     "bg": "grey",
     "anchor": ""
    }
   },
   {
    "id": "s-cmms-softwar-10",
    "type": "cards",
    "data": {
     "heading": "Built for how your industry runs maintenance",
     "intro": "",
     "columns": "3",
     "items": [
      {
       "kicker": "Manufacturing",
       "title": "Plants & factories",
       "body": "PPM scheduling, asset tracking, and breakdown management for production-critical equipment.",
       "href": "/industries/manufacturing",
       "cta": "See manufacturing"
      },
      {
       "kicker": "Educational",
       "title": "Campuses",
       "body": "Campus helpdesk, visitor management, and staff attendance in one system.",
       "href": "/industries/educational",
       "cta": "See educational"
      },
      {
       "kicker": "Residential",
       "title": "Estates & societies",
       "body": "Gate logs, resident complaints, and common area maintenance, tracked end to end.",
       "href": "/industries/residential",
       "cta": "See residential"
      }
     ],
     "bg": "white",
     "anchor": "industries"
    }
   },
   {
    "id": "s-cmms-softwar-11",
    "type": "faq",
    "data": {
     "heading": "FAQ: CMMS software common questions",
     "items": [
      {
       "q": "What is CMMS software?",
       "a": "CMMS software is a maintenance management system that helps businesses manage work orders, preventive maintenance, assets, inventory, inspections, and maintenance activities from one centralized platform."
      },
      {
       "q": "How can CMMS software improve maintenance management?",
       "a": "CMMS software helps automate maintenance workflows, schedule preventive maintenance, track assets, manage spare parts, assign work orders, and monitor maintenance performance in real time."
      },
      {
       "q": "What should a CMMS solution include?",
       "a": "Key CMMS features include work order management, preventive maintenance scheduling, asset management, spare parts and inventory tracking, technician management, inspections, maintenance reports, and dashboards."
      },
      {
       "q": "Why choose Firmity CMMS software?",
       "a": "Firmity CMMS software helps organizations manage maintenance, assets, work orders, inventory, and preventive maintenance through an integrated platform, providing better visibility and control over maintenance operations."
      }
     ],
     "bg": "grey",
     "anchor": "faq"
    }
   },
   {
    "id": "s-cmms-softwar-12",
    "type": "contact",
    "data": {
     "anchor": "contact"
    }
   }
  ]
 },
 "erp-software": {
  "title": "ERP Software",
  "settings": {
   "seo_title": "ERP Software for Business Management",
   "meta_description": "Streamline business operations with Firmity ERP software. Manage assets, maintenance, inventory, employees, expenses, compliance, and workflows in one platform.",
   "keywords": [
    "ERP software",
    "enterprise resource planning software",
    "business management software"
   ],
   "og_image": "",
   "og_image_alt": "",
   "noindex": false,
   "schema_type": "Service",
   "breadcrumb_label": "ERP Software",
   "breadcrumb_trail": [],
   "updated_on": ""
  },
  "blocks": [
   {
    "id": "s-erp-software-1",
    "type": "hero",
    "data": {
     "layout": "split",
     "eyebrow": "",
     "heading": "ERP software that connects every part of your operation.",
     "body": "Firmity's ERP software streamlines business operations by managing assets, maintenance, inventory, employees, expenses, compliance, and workflows in one platform.",
     "image": "",
     "image_alt": "",
     "cta_label": "Book a walkthrough",
     "cta_href": "#contact",
     "cta2_label": "See what it does",
     "cta2_href": "#modules",
     "note": "Trusted by facility teams in manufacturing, education, and residential estates across India.",
     "anchor": ""
    }
   },
   {
    "id": "s-erp-software-2",
    "type": "text",
    "data": {
     "heading": "",
     "body": "<p><strong>ERP software</strong> — enterprise resource planning software — brings an organization's core processes into one system instead of scattered spreadsheets and standalone tools. Firmity's ERP software connects assets, inventory, employees, expenses, and compliance workflows so every team works from the same data.</p>",
     "align": "left",
     "width": "narrow",
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-erp-software-3",
    "type": "features",
    "data": {
     "heading": "What Firmity's ERP software manages",
     "intro": "The processes most organizations run across five or six separate tools, brought into one platform.",
     "style": "plain",
     "columns": "3",
     "items": [
      {
       "title": "Asset & maintenance management",
       "body": "Track assets end to end and run preventive maintenance schedules alongside every other business process.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Inventory & vendor management",
       "body": "Manage stock, spare parts, purchase orders, and vendor rate cards from a central procurement workflow.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Employee & payroll management",
       "body": "Centralize employee records, attendance, leave, and payroll processing across every property.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Expense management",
       "body": "Track expense types, sub-types, and reports so spend is visible without manual reconciliation.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Compliance & workflows",
       "body": "Route approvals — purchase orders, leave, expenses — through configurable, auditable workflows.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Reporting dashboards",
       "body": "See operations, finance, and workforce data together instead of across disconnected tools.",
       "image": "",
       "image_alt": "",
       "href": ""
      }
     ],
     "bg": "white",
     "anchor": "modules"
    }
   },
   {
    "id": "s-erp-software-4",
    "type": "compare",
    "data": {
     "heading": "What running the business looks like without an ERP",
     "left_title": "Without ERP software",
     "left_icon": "check",
     "left_items": [
      {
       "text": "Assets, inventory, and payroll tracked in separate spreadsheets"
      },
      {
       "text": "Purchase orders approved over email with no audit trail"
      },
      {
       "text": "Employee records duplicated across HR, payroll, and site files"
      },
      {
       "text": "Expense reports compiled manually at month-end"
      },
      {
       "text": "No single view connecting operations to spend"
      }
     ],
     "right_title": "With Firmity",
     "right_items": [
      {
       "text": "One platform connecting assets, inventory, employees, and expenses"
      },
      {
       "text": "Purchase orders and approvals tracked with a timestamped workflow"
      },
      {
       "text": "Employee data entered once, used across attendance, leave, and payroll"
      },
      {
       "text": "Expense records structured by type and reportable in real time"
      },
      {
       "text": "Operational and financial data visible from the same dashboard"
      }
     ],
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-erp-software-5",
    "type": "features",
    "data": {
     "heading": "How it works",
     "intro": "Four steps to bring your operations onto one platform.",
     "style": "numbered",
     "columns": "4",
     "items": [
      {
       "title": "Centralize your masters",
       "body": "Bring assets, vendors, employees, and expense categories into one system of record.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Configure workflows",
       "body": "Set up approval chains for purchase orders, leave, and expenses that match how your organization actually runs.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Run daily operations",
       "body": "Maintenance, procurement, attendance, and payroll all update the same shared data as work happens.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Report across the business",
       "body": "Pull operational and financial reports from one platform instead of reconciling multiple tools.",
       "image": "",
       "image_alt": "",
       "href": ""
      }
     ],
     "bg": "white",
     "anchor": "how"
    }
   },
   {
    "id": "s-erp-software-6",
    "type": "table",
    "data": {
     "heading": "ERP software vs separate business tools",
     "intro": "Where disconnected spreadsheets and point tools fall short, and where an ERP platform picks it up.",
     "header": "Capability | Separate tools | Firmity ERP",
     "rows": "Asset & maintenance data | Separate spreadsheet or CMMS | Included in the platform\nInventory & procurement | Manual PO tracking | Rate cards, POs, GRN, and stock ledger\nEmployee & payroll records | Separate HR/payroll tools | Centralized employee-to-payroll flow\nExpense tracking | Compiled manually at month-end | Structured, reportable in real time\nCross-functional reporting | Reconciled across tools | One dashboard across operations & finance",
     "bg": "white",
     "anchor": "compare"
    }
   },
   {
    "id": "s-erp-software-7",
    "type": "text",
    "data": {
     "heading": "",
     "body": "<p>Need to go deeper on one process? See <a href=\"/inventory-vendor-automation-erp\">inventory & vendor automation</a>, <a href=\"/payroll-automation-erp\">payroll automation</a>, or <a href=\"/facility-expense-automation-erp\">expense automation</a>.</p>",
     "align": "left",
     "width": "narrow",
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-erp-software-8",
    "type": "features",
    "data": {
     "heading": "Why organizations choose Firmity's ERP software",
     "intro": "",
     "style": "plain",
     "columns": "2",
     "items": [
      {
       "title": "One system instead of five",
       "body": "Assets, inventory, employees, payroll, and expenses run on the same platform, not five disconnected tools.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Fewer reconciliation errors",
       "body": "Data entered once — an employee record, a purchase order — is reused everywhere it's needed.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Auditable approvals",
       "body": "Purchase orders, leave, and expense approvals are tracked with a timestamped, exportable trail.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Faster month-end reporting",
       "body": "Operational and financial data already live in one place when it's time to report.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Scales across properties",
       "body": "Every site reports into the same system, giving management one view across the whole portfolio.",
       "image": "",
       "image_alt": "",
       "href": ""
      }
     ],
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-erp-software-9",
    "type": "text",
    "data": {
     "heading": "",
     "body": "<p>Assets, inventory, employees, payroll, and expenses all share the same underlying data. Update a record once and every module that depends on it stays current automatically.</p>",
     "align": "left",
     "width": "narrow",
     "bg": "grey",
     "anchor": ""
    }
   },
   {
    "id": "s-erp-software-10",
    "type": "cards",
    "data": {
     "heading": "Built for how your industry runs operations",
     "intro": "",
     "columns": "3",
     "items": [
      {
       "kicker": "Manufacturing",
       "title": "Plants & factories",
       "body": "PPM scheduling, asset tracking, and breakdown management for production-critical equipment.",
       "href": "/industries/manufacturing",
       "cta": "See manufacturing"
      },
      {
       "kicker": "Educational",
       "title": "Campuses",
       "body": "Campus helpdesk, visitor management, and staff attendance in one system.",
       "href": "/industries/educational",
       "cta": "See educational"
      },
      {
       "kicker": "Residential",
       "title": "Estates & societies",
       "body": "Gate logs, resident complaints, and common area maintenance, tracked end to end.",
       "href": "/industries/residential",
       "cta": "See residential"
      }
     ],
     "bg": "white",
     "anchor": "industries"
    }
   },
   {
    "id": "s-erp-software-11",
    "type": "faq",
    "data": {
     "heading": "FAQ: ERP software common questions",
     "items": [
      {
       "q": "What is ERP software?",
       "a": "ERP software is a centralized business management system that connects key processes such as finance, inventory, employees, assets, procurement, and operations in one platform."
      },
      {
       "q": "How can ERP software help manage business operations?",
       "a": "ERP software helps organizations centralize data, automate routine workflows, monitor resources, improve coordination between teams, and gain real-time visibility into day-to-day operations."
      },
      {
       "q": "What should I consider when choosing an ERP solution?",
       "a": "Consider the software's features, scalability, customization options, integrations, reporting capabilities, ease of use, implementation requirements, and ability to support your organization's specific workflows."
      },
      {
       "q": "Why choose Firmity ERP software?",
       "a": "Firmity provides an integrated ERP platform for managing operational processes, including assets, maintenance, inventory, employees, expenses, compliance, and other facility-related workflows from a centralized system."
      }
     ],
     "bg": "grey",
     "anchor": "faq"
    }
   },
   {
    "id": "s-erp-software-12",
    "type": "contact",
    "data": {
     "anchor": "contact"
    }
   }
  ]
 },
 "asset-management-software": {
  "title": "Asset Management Software",
  "settings": {
   "seo_title": "Asset Management Software for Smarter Asset Tracking",
   "meta_description": "Manage and track assets with Firmity asset management software. Monitor asset records, locations, maintenance, lifecycle details, and performance from one platform.",
   "keywords": [
    "asset management software",
    "asset tracking software"
   ],
   "og_image": "",
   "og_image_alt": "",
   "noindex": false,
   "schema_type": "Service",
   "breadcrumb_label": "Asset Management Software",
   "breadcrumb_trail": [],
   "updated_on": ""
  },
  "blocks": [
   {
    "id": "s-asset-manage-1",
    "type": "hero",
    "data": {
     "layout": "split",
     "eyebrow": "",
     "heading": "Asset management software for smarter asset tracking.",
     "body": "Manage and track assets with Firmity asset management software. Monitor asset records, locations, maintenance, lifecycle details, and performance from one platform.",
     "image": "",
     "image_alt": "",
     "cta_label": "Book a walkthrough",
     "cta_href": "#contact",
     "cta2_label": "See what it does",
     "cta2_href": "#modules",
     "note": "Trusted by facility teams in manufacturing, education, and residential estates across India.",
     "anchor": ""
    }
   },
   {
    "id": "s-asset-manage-2",
    "type": "text",
    "data": {
     "heading": "",
     "body": "<p><strong>Asset management software</strong> gives facility and operations teams one centralized record for every physical asset — location, status, service history, and lifecycle details — instead of spreadsheets and paper registers. Firmity's asset management software connects that record to maintenance activity, so nothing is tracked twice.</p>",
     "align": "left",
     "width": "narrow",
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-asset-manage-3",
    "type": "features",
    "data": {
     "heading": "What Firmity's asset management software covers",
     "intro": "Everything needed to track an asset from purchase through service history to retirement.",
     "style": "plain",
     "columns": "3",
     "items": [
      {
       "title": "Centralized asset master",
       "body": "A single record per asset — name, category, manufacturer, location, status, value, and ownership type (owned, rented, spare).",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Asset QR code tagging",
       "body": "Every asset carries a unique QR code; scanning it (role-based) opens its full record, history, and linked spare parts.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Location & movement tracking",
       "body": "Know exactly where an asset is, track transfers between locations, and keep a movement history per asset.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Service & maintenance scheduling",
       "body": "Last service, next service, and due-date reminders, with a dedicated view for assets overdue for service.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Asset & PPM relationship",
       "body": "Assets link to maintenance tasks directly, so a failed checklist item generates an actionable item tied to the asset.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Full asset history",
       "body": "Service records, actionable issues and resolutions, and movement history retained against every asset over its lifecycle.",
       "image": "",
       "image_alt": "",
       "href": ""
      }
     ],
     "bg": "white",
     "anchor": "modules"
    }
   },
   {
    "id": "s-asset-manage-4",
    "type": "compare",
    "data": {
     "heading": "What asset tracking looks like without dedicated software",
     "left_title": "Without asset management software",
     "left_icon": "check",
     "left_items": [
      {
       "text": "Asset records spread across spreadsheets, folders, and memory"
      },
      {
       "text": "No way to tell what's overdue for service until it fails"
      },
      {
       "text": "Asset location and ownership status untracked between transfers"
      },
      {
       "text": "Warranty and AMC dates missed because nothing flags them"
      },
      {
       "text": "No link between a maintenance issue and the asset it happened on"
      }
     ],
     "right_title": "With Firmity",
     "right_items": [
      {
       "text": "One record per asset — location, status, value, and history in one place"
      },
      {
       "text": "Service-overdue assets flagged automatically, before they fail"
      },
      {
       "text": "Every transfer and location change logged against the asset"
      },
      {
       "text": "Warranty and AMC expiry tracked with reminders, not guesswork"
      },
      {
       "text": "Failed checklist items linked straight back to the asset as actionable items"
      }
     ],
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-asset-manage-5",
    "type": "features",
    "data": {
     "heading": "How it works",
     "intro": "Four steps to bring every asset onto one live record.",
     "style": "numbered",
     "columns": "4",
     "items": [
      {
       "title": "Register your assets",
       "body": "Log every asset once — category, manufacturer, location, value, and ownership type — as a shared record.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Tag with QR codes",
       "body": "Print and attach a unique QR code per asset so anyone with access can pull its full record on-site.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Track service & movement",
       "body": "Service dates, transfers, and location changes update the asset's record automatically as they happen.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Review history & compliance",
       "body": "Pull complete service, issue, and movement history for any asset whenever an audit needs it.",
       "image": "",
       "image_alt": "",
       "href": ""
      }
     ],
     "bg": "white",
     "anchor": "how"
    }
   },
   {
    "id": "s-asset-manage-6",
    "type": "table",
    "data": {
     "heading": "Asset management software vs manual tracking",
     "intro": "Where a spreadsheet or paper register falls short, and where dedicated asset management software picks it up.",
     "header": "Capability | Manual tracking | Firmity",
     "rows": "Asset records | Spreadsheet or paper register | Centralized asset master\nLocating an asset | Manual search or asking around | QR scan or location filter\nService due dates | Tracked manually, often missed | Auto-flagged overdue view\nWarranty / AMC tracking | Noted separately, easy to lose | Tracked against the asset record\nAsset history | Scattered across files | Full lifecycle history in one place",
     "bg": "white",
     "anchor": "compare"
    }
   },
   {
    "id": "s-asset-manage-7",
    "type": "text",
    "data": {
     "heading": "",
     "body": "<p>Need the maintenance side too? See how this connects with <a href=\"/assets-spares-automation\">assets & spares automation</a> or the broader <a href=\"/cmms-software\">CMMS software</a>.</p>",
     "align": "left",
     "width": "narrow",
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-asset-manage-8",
    "type": "features",
    "data": {
     "heading": "Why facility teams choose Firmity's asset management software",
     "intro": "",
     "style": "plain",
     "columns": "2",
     "items": [
      {
       "title": "Never lose track of an asset",
       "body": "Every asset has a QR code and a location record, so finding it doesn't depend on asking around.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Service happens before failure",
       "body": "Overdue-service assets are flagged automatically instead of discovered when they break down.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Warranty & AMC dates don't slip",
       "body": "Expiry reminders mean you claim under warranty instead of paying for a repair you didn't need to.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Maintenance issues trace back to the asset",
       "body": "A failed checklist item becomes an actionable item linked to the exact asset, not a generic ticket.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Audit-ready asset history",
       "body": "Fifteen years of service, movement, and issue history stay attached to the asset, not scattered across files.",
       "image": "",
       "image_alt": "",
       "href": ""
      }
     ],
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-asset-manage-9",
    "type": "text",
    "data": {
     "heading": "",
     "body": "<p>Every asset carries its own QR code, location, and history. Scan it on-site and the full record — service dates, warranty, linked spares — is right there, not buried in a spreadsheet.</p>",
     "align": "left",
     "width": "narrow",
     "bg": "grey",
     "anchor": ""
    }
   },
   {
    "id": "s-asset-manage-10",
    "type": "cards",
    "data": {
     "heading": "Built for how your industry manages assets",
     "intro": "",
     "columns": "3",
     "items": [
      {
       "kicker": "Manufacturing",
       "title": "Plants & factories",
       "body": "PPM scheduling, asset tracking, and breakdown management for production-critical equipment.",
       "href": "/industries/manufacturing",
       "cta": "See manufacturing"
      },
      {
       "kicker": "Educational",
       "title": "Campuses",
       "body": "Campus helpdesk, visitor management, and staff attendance in one system.",
       "href": "/industries/educational",
       "cta": "See educational"
      },
      {
       "kicker": "Residential",
       "title": "Estates & societies",
       "body": "Gate logs, resident complaints, and common area maintenance, tracked end to end.",
       "href": "/industries/residential",
       "cta": "See residential"
      }
     ],
     "bg": "white",
     "anchor": "industries"
    }
   },
   {
    "id": "s-asset-manage-11",
    "type": "faq",
    "data": {
     "heading": "FAQ: Asset management software common questions",
     "items": [
      {
       "q": "What is asset management software?",
       "a": "Asset management software helps organizations maintain centralized records of physical assets, monitor their locations and status, track maintenance activities, and manage asset information throughout its lifecycle."
      },
      {
       "q": "How can asset management software improve asset control?",
       "a": "It gives teams a centralized view of assets, making it easier to monitor ownership, location, condition, maintenance history, and other important asset information while reducing manual record keeping."
      },
      {
       "q": "What capabilities should an asset management system have?",
       "a": "Useful capabilities include asset registration, asset tracking, location management, maintenance history, lifecycle monitoring, document management, asset assignment, alerts, and reporting."
      },
      {
       "q": "Why choose Firmity asset management software?",
       "a": "Firmity helps organizations centralize asset records, monitor asset information, connect assets with maintenance activities, and manage asset-related operations through an integrated facility management platform."
      }
     ],
     "bg": "grey",
     "anchor": "faq"
    }
   },
   {
    "id": "s-asset-manage-12",
    "type": "contact",
    "data": {
     "anchor": "contact"
    }
   }
  ]
 },
 "complaint-management-software": {
  "title": "Complaint Management Software",
  "settings": {
   "seo_title": "Complaint Management Software for Faster Resolution",
   "meta_description": "Manage complaints efficiently with Firmity complaint management software. Track requests, assign tasks, monitor resolution status, and improve service operations.",
   "keywords": [
    "complaint management software",
    "complaint tracking software"
   ],
   "og_image": "",
   "og_image_alt": "",
   "noindex": false,
   "schema_type": "Service",
   "breadcrumb_label": "Complaint Management Software",
   "breadcrumb_trail": [],
   "updated_on": ""
  },
  "blocks": [
   {
    "id": "s-complaint-ma-1",
    "type": "hero",
    "data": {
     "layout": "split",
     "eyebrow": "",
     "heading": "Complaint management software for faster resolution.",
     "body": "Manage complaints efficiently with Firmity complaint management software. Track requests, assign tasks, monitor resolution status, and improve service operations.",
     "image": "",
     "image_alt": "",
     "cta_label": "Book a walkthrough",
     "cta_href": "#contact",
     "cta2_label": "See what it does",
     "cta2_href": "#modules",
     "note": "Trusted by facility teams in manufacturing, education, and residential estates across India.",
     "anchor": ""
    }
   },
   {
    "id": "s-complaint-ma-2",
    "type": "text",
    "data": {
     "heading": "",
     "body": "<p><strong>Complaint management software</strong> centralizes how complaints are logged, assigned, and resolved, replacing phone calls and WhatsApp threads with a trackable workflow. Firmity's complaint management software routes every ticket to the right responder and requires proof before it can close.</p>",
     "align": "left",
     "width": "narrow",
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-complaint-ma-3",
    "type": "features",
    "data": {
     "heading": "What Firmity's complaint management software covers",
     "intro": "From logging a complaint to closing it with evidence, every step is tracked.",
     "style": "plain",
     "columns": "3",
     "items": [
      {
       "title": "QR-based complaint registration",
       "body": "Scan a location QR to log a complaint with the location auto-populated — no login required, with SMS tracking for guests.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Workflow-based assignment",
       "body": "Complaints route to the right responder group by category, with manual reassignment and an escalation hierarchy when needed.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Full ticket lifecycle",
       "body": "Open, In Progress, On Hold, Resolved, Closed — with SLA pausing on hold and no complaint auto-closed without a resolution.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "SLA management & escalation",
       "body": "Response and resolution SLAs run on working hours, with automatic escalation triggered only after a breach.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Resolution with photo evidence",
       "body": "Every resolution requires a remark and mandatory post-resolution photo evidence before a ticket can close.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Tracking without login",
       "body": "Anyone can check status by mobile number and tracking ID — no account or login required.",
       "image": "",
       "image_alt": "",
       "href": ""
      }
     ],
     "bg": "white",
     "anchor": "modules"
    }
   },
   {
    "id": "s-complaint-ma-4",
    "type": "compare",
    "data": {
     "heading": "What complaint handling looks like without dedicated software",
     "left_title": "Without complaint management software",
     "left_icon": "check",
     "left_items": [
      {
       "text": "Complaints logged over calls, WhatsApp, or a register that gets lost"
      },
      {
       "text": "No way to tell who a complaint was assigned to, or when"
      },
      {
       "text": "Tickets marked resolved with no proof the work was done"
      },
      {
       "text": "SLA breaches discovered only when someone complains again"
      },
      {
       "text": "No record of how long a complaint actually took to close"
      }
     ],
     "right_title": "With Firmity",
     "right_items": [
      {
       "text": "Complaints logged in seconds via QR, with location auto-captured"
      },
      {
       "text": "Every ticket assigned to a responder group with a visible owner"
      },
      {
       "text": "Resolution requires a remark and photo evidence before closing"
      },
      {
       "text": "SLA breaches escalate automatically, not after a second complaint"
      },
      {
       "text": "Turnaround time and resolution history tracked for every ticket"
      }
     ],
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-complaint-ma-5",
    "type": "features",
    "data": {
     "heading": "How it works",
     "intro": "Four steps from a raised complaint to a closed, verified ticket.",
     "style": "numbered",
     "columns": "4",
     "items": [
      {
       "title": "Deploy location QR codes",
       "body": "Place QR codes at each location so anyone can raise a complaint with location and category pre-filled.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Route by category",
       "body": "Complaints assign automatically to the right responder group based on category, with reassignment when needed.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Resolve with evidence",
       "body": "Responders close tickets with a remark and mandatory photo evidence — no complaint closes without proof.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Track SLAs & report",
       "body": "Response and resolution SLAs run automatically, escalating breaches and rolling up into dashboards.",
       "image": "",
       "image_alt": "",
       "href": ""
      }
     ],
     "bg": "white",
     "anchor": "how"
    }
   },
   {
    "id": "s-complaint-ma-6",
    "type": "table",
    "data": {
     "heading": "Complaint management software vs manual handling",
     "intro": "Where phone calls and WhatsApp threads fall short, and where dedicated software picks it up.",
     "header": "Capability | Manual handling | Firmity",
     "rows": "Logging a complaint | Phone call or WhatsApp message | QR scan, location auto-filled\nAssignment | Manually routed by a supervisor | Auto-assigned by category workflow\nResolution proof | Verbal confirmation only | Remark + mandatory photo evidence\nSLA tracking | Tracked informally, if at all | Working-hours-aware, auto-escalating\nStatus tracking | Calling to check | Mobile number + tracking ID, no login",
     "bg": "white",
     "anchor": "compare"
    }
   },
   {
    "id": "s-complaint-ma-7",
    "type": "text",
    "data": {
     "heading": "",
     "body": "<p>Go deeper on the full workflow in <a href=\"/complaint-helpdesk-automation\">complaint & helpdesk automation</a>, or see how it fits into <a href=\"/cafm-software\">CAFM software</a>.</p>",
     "align": "left",
     "width": "narrow",
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-complaint-ma-8",
    "type": "features",
    "data": {
     "heading": "Why teams choose Firmity's complaint management software",
     "intro": "",
     "style": "plain",
     "columns": "2",
     "items": [
      {
       "title": "Faster resolution",
       "body": "Tickets route to the right responder group the moment they're raised, with SLA timers already running.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "No complaint slips through",
       "body": "Every ticket needs a remark and photo evidence to close — nothing gets marked resolved without proof.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "SLA breaches escalate on their own",
       "body": "Escalation triggers automatically after a breach, instead of waiting for a second complaint.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "No login needed to check status",
       "body": "Anyone can track a complaint by mobile number and tracking ID, reducing repeat follow-up calls.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Full audit trail on every ticket",
       "body": "Category, location, responder, remarks, and turnaround time are retained for every complaint.",
       "image": "",
       "image_alt": "",
       "href": ""
      }
     ],
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-complaint-ma-9",
    "type": "text",
    "data": {
     "heading": "",
     "body": "<p>Every ticket carries its category, location, responder, and resolution evidence. Nothing closes without a remark and a photo — so resolved actually means resolved.</p>",
     "align": "left",
     "width": "narrow",
     "bg": "grey",
     "anchor": ""
    }
   },
   {
    "id": "s-complaint-ma-10",
    "type": "cards",
    "data": {
     "heading": "Built for how your industry handles complaints",
     "intro": "",
     "columns": "3",
     "items": [
      {
       "kicker": "Manufacturing",
       "title": "Plants & factories",
       "body": "PPM scheduling, asset tracking, and breakdown management for production-critical equipment.",
       "href": "/industries/manufacturing",
       "cta": "See manufacturing"
      },
      {
       "kicker": "Educational",
       "title": "Campuses",
       "body": "Campus helpdesk, visitor management, and staff attendance in one system.",
       "href": "/industries/educational",
       "cta": "See educational"
      },
      {
       "kicker": "Residential",
       "title": "Estates & societies",
       "body": "Gate logs, resident complaints, and common area maintenance, tracked end to end.",
       "href": "/industries/residential",
       "cta": "See residential"
      }
     ],
     "bg": "white",
     "anchor": "industries"
    }
   },
   {
    "id": "s-complaint-ma-11",
    "type": "faq",
    "data": {
     "heading": "FAQ: Complaint management software common questions",
     "items": [
      {
       "q": "What is complaint management software?",
       "a": "Complaint management software helps organizations record, assign, track, and resolve complaints through a centralized digital system, making it easier to monitor issues from submission to closure."
      },
      {
       "q": "How does complaint management software improve issue resolution?",
       "a": "It helps teams automatically route complaints, assign them to responsible staff, track progress, set priorities, and maintain resolution records for better operational visibility."
      },
      {
       "q": "What features should complaint management software have?",
       "a": "Important features include complaint registration, ticket assignment, priority management, status tracking, notifications, escalation workflows, response tracking, reporting, and complaint history."
      },
      {
       "q": "Why choose Firmity complaint management software?",
       "a": "Firmity helps organizations centralize complaint handling, assign requests to the right teams, monitor resolution progress, and maintain complaint records as part of an integrated facility management platform."
      }
     ],
     "bg": "grey",
     "anchor": "faq"
    }
   },
   {
    "id": "s-complaint-ma-12",
    "type": "contact",
    "data": {
     "anchor": "contact"
    }
   }
  ]
 },
 "visitor-management-software": {
  "title": "Visitor Management Software",
  "settings": {
   "seo_title": "Visitor Management Software for Offices",
   "meta_description": "Simplify visitor registration and tracking with Firmity visitor management software. Manage check-ins, approvals, visitor records, and access efficiently.",
   "keywords": [
    "visitor management software",
    "visitor management system"
   ],
   "og_image": "",
   "og_image_alt": "",
   "noindex": false,
   "schema_type": "Service",
   "breadcrumb_label": "Visitor Management Software",
   "breadcrumb_trail": [],
   "updated_on": ""
  },
  "blocks": [
   {
    "id": "s-visitor-mana-1",
    "type": "hero",
    "data": {
     "layout": "split",
     "eyebrow": "",
     "heading": "Visitor management software for offices that take entry seriously.",
     "body": "Simplify visitor registration and tracking with Firmity visitor management software. Manage check-ins, approvals, visitor records, and access efficiently.",
     "image": "",
     "image_alt": "",
     "cta_label": "Book a walkthrough",
     "cta_href": "#contact",
     "cta2_label": "See what it does",
     "cta2_href": "#modules",
     "note": "Trusted by facility teams in manufacturing, education, and residential estates across India.",
     "anchor": ""
    }
   },
   {
    "id": "s-visitor-mana-2",
    "type": "text",
    "data": {
     "heading": "",
     "body": "<p><strong>Visitor management software</strong> replaces the paper register at the gate with digital registration, host approval, and a searchable visit history. Firmity's visitor management software makes sure no one enters a building without the host actually approving it.</p>",
     "align": "left",
     "width": "narrow",
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-visitor-mana-3",
    "type": "features",
    "data": {
     "heading": "What Firmity's visitor management software covers",
     "intro": "From the gate to checkout, every visit is registered, approved, and tracked.",
     "style": "plain",
     "columns": "3",
     "items": [
      {
       "title": "QR-based visitor registration",
       "body": "Visitors scan a property or gate QR code, select a department, and register with photo capture at the gate.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Host approval workflow",
       "body": "The system notifies the host by email and SMS; entry is granted only after the host approves the visit.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Department & host mapping",
       "body": "Each property configures its own departments and mapped employees, so visitors reach the right contact person.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Check-in / check-out tracking",
       "body": "Guards verify and grant entry on approval, and record checkout manually or via QR rescan for a complete visit record.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Visitor records & history",
       "body": "Every visit — purpose, contact person, items carried, in/out time — is retained and searchable with date-range filters.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Visitor dashboard & export",
       "body": "Approved, rejected, and in-progress visits roll up into a dashboard, exportable for front-desk and security review.",
       "image": "",
       "image_alt": "",
       "href": ""
      }
     ],
     "bg": "white",
     "anchor": "modules"
    }
   },
   {
    "id": "s-visitor-mana-4",
    "type": "compare",
    "data": {
     "heading": "What visitor entry looks like without dedicated software",
     "left_title": "Without visitor management software",
     "left_icon": "check",
     "left_items": [
      {
       "text": "Visitors signing a paper register at the gate"
      },
      {
       "text": "No way to confirm a host actually approved a visit before entry"
      },
      {
       "text": "Visitor records impossible to search after the fact"
      },
      {
       "text": "No record of what a visitor was carrying in or out"
      },
      {
       "text": "Reception has no dashboard of who's on-site right now"
      }
     ],
     "right_title": "With Firmity",
     "right_items": [
      {
       "text": "Visitors register digitally with photo capture at the gate"
      },
      {
       "text": "Entry granted only after the host approves the request"
      },
      {
       "text": "Every visit searchable by name, date, or department"
      },
      {
       "text": "Items carried in and out logged against the visit record"
      },
      {
       "text": "Live dashboard of every approved, pending, and rejected visit"
      }
     ],
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-visitor-mana-5",
    "type": "features",
    "data": {
     "heading": "How it works",
     "intro": "Four steps from arrival at the gate to a logged, approved visit.",
     "style": "numbered",
     "columns": "4",
     "items": [
      {
       "title": "Configure departments & hosts",
       "body": "Map each department to its employees so a visitor can select the right contact person at check-in.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Register visitors at the gate",
       "body": "A QR scan or guard-assisted entry captures name, purpose, contact person, and a photo.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Approve & grant entry",
       "body": "The host approves or rejects via notification; the guard verifies and grants entry only on approval.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Track & report",
       "body": "Checkout, visit history, and dashboards are available to front-desk and security without extra paperwork.",
       "image": "",
       "image_alt": "",
       "href": ""
      }
     ],
     "bg": "white",
     "anchor": "how"
    }
   },
   {
    "id": "s-visitor-mana-6",
    "type": "table",
    "data": {
     "heading": "Visitor management software vs a paper register",
     "intro": "Where a sign-in book falls short, and where dedicated visitor management software picks it up.",
     "header": "Capability | Paper register | Firmity",
     "rows": "Visitor registration | Paper register at the gate | QR-based, with photo capture\nHost approval | Verbal confirmation or a phone call | Notification-based approve/reject\nVisit history | Impossible to search reliably | Searchable, filterable by date\nItems carried | Rarely logged | Recorded against the visit\nFront-desk visibility | No live view of who's on-site | Live dashboard, exportable",
     "bg": "white",
     "anchor": "compare"
    }
   },
   {
    "id": "s-visitor-mana-7",
    "type": "text",
    "data": {
     "heading": "",
     "body": "<p>Go deeper on the full workflow in <a href=\"/visitor-management-automation\">visitor management automation</a>, or see how it fits into <a href=\"/cafm-software\">CAFM software</a>.</p>",
     "align": "left",
     "width": "narrow",
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-visitor-mana-8",
    "type": "features",
    "data": {
     "heading": "Why offices choose Firmity's visitor management software",
     "intro": "",
     "style": "plain",
     "columns": "2",
     "items": [
      {
       "title": "No unapproved entries",
       "body": "Entry is granted only after the host approves — never on the guard's judgment alone.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Faster check-in",
       "body": "QR-based registration with department mapping gets visitors to the right host without back-and-forth at the gate.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Complete, searchable visit history",
       "body": "Every visit is retained with purpose, contact person, and timing — searchable whenever it's needed.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Better security visibility",
       "body": "Front-desk and security see a live dashboard of who's on-site, not a paper register no one reviews.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Accountability on items carried",
       "body": "Items carried in and out are logged against the visit, reducing disputes at exit.",
       "image": "",
       "image_alt": "",
       "href": ""
      }
     ],
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-visitor-mana-9",
    "type": "text",
    "data": {
     "heading": "",
     "body": "<p>Registration, host approval, and checkout share the same visit record — reception, security, and hosts all see the same information, updated the moment it happens.</p>",
     "align": "left",
     "width": "narrow",
     "bg": "grey",
     "anchor": ""
    }
   },
   {
    "id": "s-visitor-mana-10",
    "type": "cards",
    "data": {
     "heading": "Built for how your industry manages visitors",
     "intro": "",
     "columns": "3",
     "items": [
      {
       "kicker": "Manufacturing",
       "title": "Plants & factories",
       "body": "PPM scheduling, asset tracking, and breakdown management for production-critical equipment.",
       "href": "/industries/manufacturing",
       "cta": "See manufacturing"
      },
      {
       "kicker": "Educational",
       "title": "Campuses",
       "body": "Campus helpdesk, visitor management, and staff attendance in one system.",
       "href": "/industries/educational",
       "cta": "See educational"
      },
      {
       "kicker": "Residential",
       "title": "Estates & societies",
       "body": "Gate logs, resident complaints, and common area maintenance, tracked end to end.",
       "href": "/industries/residential",
       "cta": "See residential"
      }
     ],
     "bg": "white",
     "anchor": "industries"
    }
   },
   {
    "id": "s-visitor-mana-11",
    "type": "faq",
    "data": {
     "heading": "FAQ: Visitor management software common questions",
     "items": [
      {
       "q": "What is visitor management software?",
       "a": "Visitor management software is a digital solution that helps organizations register, verify, track, and manage visitors while maintaining accurate visitor records."
      },
      {
       "q": "How does visitor management software improve visitor handling?",
       "a": "It streamlines visitor registration, check-ins, approvals, notifications, and visitor tracking, helping reception and facility teams manage visitors more efficiently."
      },
      {
       "q": "What features should I look for in visitor management software?",
       "a": "Look for features such as digital visitor registration, pre-registration, check-in and check-out tracking, visitor records, host notifications, approval workflows, and visitor reporting."
      },
      {
       "q": "Why choose Firmity visitor management software?",
       "a": "Firmity helps organizations manage visitor registration, track entries and exits, maintain visitor records, and streamline visitor-related workflows through a centralized facility management platform."
      }
     ],
     "bg": "grey",
     "anchor": "faq"
    }
   },
   {
    "id": "s-visitor-mana-12",
    "type": "contact",
    "data": {
     "anchor": "contact"
    }
   }
  ]
 },
 "employee-management-software": {
  "title": "Employee Management Software",
  "settings": {
   "seo_title": "Employee Management Software for Workforce Operations",
   "meta_description": "Simplify employee management with Firmity. Manage employee records, attendance, tasks, payroll, and workforce operations from one centralized platform.",
   "keywords": [
    "employee management software",
    "workforce management software"
   ],
   "og_image": "",
   "og_image_alt": "",
   "noindex": false,
   "schema_type": "Service",
   "breadcrumb_label": "Employee Management Software",
   "breadcrumb_trail": [],
   "updated_on": ""
  },
  "blocks": [
   {
    "id": "s-employee-man-1",
    "type": "hero",
    "data": {
     "layout": "split",
     "eyebrow": "",
     "heading": "Employee management software for workforce operations.",
     "body": "Simplify employee management with Firmity. Manage employee records, attendance, tasks, payroll, and workforce operations from one centralized platform.",
     "image": "",
     "image_alt": "",
     "cta_label": "Book a walkthrough",
     "cta_href": "#contact",
     "cta2_label": "See what it does",
     "cta2_href": "#modules",
     "note": "Trusted by facility teams in manufacturing, education, and residential estates across India.",
     "anchor": ""
    }
   },
   {
    "id": "s-employee-man-2",
    "type": "text",
    "data": {
     "heading": "",
     "body": "<p><strong>Employee management software</strong> centralizes employee records, attendance, leave, and workforce activity into one system, instead of scattered HR files and paper registers. Firmity's employee management software keeps one record per employee that every process draws from.</p>",
     "align": "left",
     "width": "narrow",
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-employee-man-3",
    "type": "features",
    "data": {
     "heading": "What Firmity's employee management software covers",
     "intro": "From onboarding to attendance and leave, workforce operations run on one platform.",
     "style": "plain",
     "columns": "3",
     "items": [
      {
       "title": "Centralized employee master",
       "body": "Employee code, contact details, department, designation, reporting manager, and documents in one searchable record.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Onboarding & transfers",
       "body": "Onboard new employees with the same structured fields, and search or transfer employees by name, code, or ID.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Attendance management",
       "body": "Monthly calendar view of present, absent, and leave status, with check-in/check-out times and CSV export.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Leave management",
       "body": "CL, SL, EL, and comp-off types with allocation, balances by financial year, and an approve/reject workflow.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Geo-tagged location records",
       "body": "Employee visit locations are logged with latitude/longitude and visit type for field and multi-site teams.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Role-based access & reporting",
       "body": "Create users with defined access levels and pull workforce reports across departments and properties.",
       "image": "",
       "image_alt": "",
       "href": ""
      }
     ],
     "bg": "white",
     "anchor": "modules"
    }
   },
   {
    "id": "s-employee-man-4",
    "type": "compare",
    "data": {
     "heading": "What workforce management looks like without dedicated software",
     "left_title": "Without employee management software",
     "left_icon": "check",
     "left_items": [
      {
       "text": "Employee records duplicated across HR files and site registers"
      },
      {
       "text": "Attendance marked on paper sheets or a shared spreadsheet"
      },
      {
       "text": "Leave balances tracked manually, prone to errors"
      },
      {
       "text": "No easy way to search or transfer an employee's record"
      },
      {
       "text": "No visibility into where field staff actually are"
      }
     ],
     "right_title": "With Firmity",
     "right_items": [
      {
       "text": "One employee record used across attendance, leave, and payroll"
      },
      {
       "text": "Attendance tracked digitally with check-in/check-out times"
      },
      {
       "text": "Leave balances calculated automatically by type and financial year"
      },
      {
       "text": "Employees searchable by code, name, phone, PAN, or bank account"
      },
      {
       "text": "Field staff locations logged with geo-tagged visit records"
      }
     ],
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-employee-man-5",
    "type": "features",
    "data": {
     "heading": "How it works",
     "intro": "Four steps to bring workforce operations onto one system.",
     "style": "numbered",
     "columns": "4",
     "items": [
      {
       "title": "Onboard employees",
       "body": "Enter employee details once — contact, department, designation, and documents — into a single master record.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Track attendance",
       "body": "Daily attendance, check-in/out times, and holidays are recorded against each employee automatically.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Manage leave",
       "body": "Leave types, balances, and approvals run through a structured workflow instead of manual tracking.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Search, transfer & report",
       "body": "Find any employee instantly and pull workforce reports across departments or properties.",
       "image": "",
       "image_alt": "",
       "href": ""
      }
     ],
     "bg": "white",
     "anchor": "how"
    }
   },
   {
    "id": "s-employee-man-6",
    "type": "table",
    "data": {
     "heading": "Employee management software vs manual HR records",
     "intro": "Where spreadsheets and paper files fall short, and where dedicated software picks it up.",
     "header": "Capability | Manual records | Firmity",
     "rows": "Employee records | Spreadsheets or paper files | Centralized, searchable master\nAttendance tracking | Paper register or manual entry | Digital calendar with export\nLeave balances | Calculated manually | Auto-tracked by type & financial year\nEmployee search | Manual lookup across files | Search by code, name, phone, PAN\nField staff visibility | Untracked | Geo-tagged visit records",
     "bg": "white",
     "anchor": "compare"
    }
   },
   {
    "id": "s-employee-man-7",
    "type": "text",
    "data": {
     "heading": "",
     "body": "<p>Go deeper on the full workflow in <a href=\"/employee-management-automation\">employee management automation</a>, or see the related <a href=\"/payroll-management-software\">payroll management software</a>.</p>",
     "align": "left",
     "width": "narrow",
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-employee-man-8",
    "type": "features",
    "data": {
     "heading": "Why teams choose Firmity's employee management software",
     "intro": "",
     "style": "plain",
     "columns": "2",
     "items": [
      {
       "title": "One record, every process",
       "body": "Employee data entered once feeds attendance, leave, and payroll without re-entry.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Accurate leave balances",
       "body": "CL, SL, EL, and comp-off balances are tracked automatically by financial year, not on paper.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Faster employee lookup",
       "body": "Search by name, code, phone, PAN, Aadhaar, or bank account instead of digging through files.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Visibility into field teams",
       "body": "Geo-tagged location records show where field and site staff actually are.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Role-based, auditable access",
       "body": "User accounts and permissions are defined per role, keeping sensitive records controlled.",
       "image": "",
       "image_alt": "",
       "href": ""
      }
     ],
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-employee-man-9",
    "type": "text",
    "data": {
     "heading": "",
     "body": "<p>One employee record feeds attendance, leave, and payroll — update it once, and every downstream process stays accurate without re-entry.</p>",
     "align": "left",
     "width": "narrow",
     "bg": "grey",
     "anchor": ""
    }
   },
   {
    "id": "s-employee-man-10",
    "type": "cards",
    "data": {
     "heading": "Built for how your industry manages its workforce",
     "intro": "",
     "columns": "3",
     "items": [
      {
       "kicker": "Manufacturing",
       "title": "Plants & factories",
       "body": "PPM scheduling, asset tracking, and breakdown management for production-critical equipment.",
       "href": "/industries/manufacturing",
       "cta": "See manufacturing"
      },
      {
       "kicker": "Educational",
       "title": "Campuses",
       "body": "Campus helpdesk, visitor management, and staff attendance in one system.",
       "href": "/industries/educational",
       "cta": "See educational"
      },
      {
       "kicker": "Residential",
       "title": "Estates & societies",
       "body": "Gate logs, resident complaints, and common area maintenance, tracked end to end.",
       "href": "/industries/residential",
       "cta": "See residential"
      }
     ],
     "bg": "white",
     "anchor": "industries"
    }
   },
   {
    "id": "s-employee-man-11",
    "type": "faq",
    "data": {
     "heading": "FAQ: Employee management software common questions",
     "items": [
      {
       "q": "What is employee management software?",
       "a": "Employee management software is a digital platform that helps organizations manage employee information, attendance, tasks, payroll-related processes, and workforce activities from one centralized system."
      },
      {
       "q": "How does employee management software help businesses?",
       "a": "It helps streamline employee records, attendance tracking, task management, workforce coordination, and reporting while reducing manual administrative work."
      },
      {
       "q": "What features should an employee management system include?",
       "a": "Key features can include employee records, attendance management, task allocation, workforce tracking, payroll management, reporting, notifications, and role-based access."
      },
      {
       "q": "Why choose Firmity employee management software?",
       "a": "Firmity helps organizations manage employee information and workforce-related activities alongside other facility operations, providing centralized visibility across teams and processes."
      }
     ],
     "bg": "grey",
     "anchor": "faq"
    }
   },
   {
    "id": "s-employee-man-12",
    "type": "contact",
    "data": {
     "anchor": "contact"
    }
   }
  ]
 },
 "payroll-management-software": {
  "title": "Payroll Management Software",
  "settings": {
   "seo_title": "Payroll Management Software for Easy Payroll Processing",
   "meta_description": "Simplify payroll operations with Firmity payroll management software. Manage employee payroll, attendance, salary records, and payroll workflows from one platform.",
   "keywords": [
    "payroll management software",
    "payroll processing software"
   ],
   "og_image": "",
   "og_image_alt": "",
   "noindex": false,
   "schema_type": "Service",
   "breadcrumb_label": "Payroll Management Software",
   "breadcrumb_trail": [],
   "updated_on": ""
  },
  "blocks": [
   {
    "id": "s-payroll-mana-1",
    "type": "hero",
    "data": {
     "layout": "split",
     "eyebrow": "",
     "heading": "Payroll management software for easy payroll processing.",
     "body": "Simplify payroll operations with Firmity payroll management software. Manage employee payroll, attendance, salary records, and payroll workflows from one platform.",
     "image": "",
     "image_alt": "",
     "cta_label": "Book a walkthrough",
     "cta_href": "#contact",
     "cta2_label": "See what it does",
     "cta2_href": "#modules",
     "note": "Trusted by facility teams in manufacturing, education, and residential estates across India.",
     "anchor": ""
    }
   },
   {
    "id": "s-payroll-mana-2",
    "type": "text",
    "data": {
     "heading": "",
     "body": "<p><strong>Payroll management software</strong> connects salary records, attendance, and leave data so pay runs are accurate without manual reconciliation. Firmity's payroll management software processes payroll alongside the same employee data your attendance and HR records already use.</p>",
     "align": "left",
     "width": "narrow",
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-payroll-mana-3",
    "type": "features",
    "data": {
     "heading": "What Firmity's payroll management software covers",
     "intro": "From attendance sync to payroll reporting, every step runs on the same platform.",
     "style": "plain",
     "columns": "3",
     "items": [
      {
       "title": "Attendance-integrated payroll",
       "body": "Payroll draws directly from attendance and leave records, so pay runs match actual working days without manual reconciliation.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Employee salary records",
       "body": "Salary structure, bank details, and payment history are stored against each employee's master record.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Leave & comp-off deductions",
       "body": "CL, SL, EL, and comp-off balances factor into payroll automatically, reducing manual deduction calculations.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Payroll processing workflow",
       "body": "Process payroll runs across properties from one platform instead of reconciling separate site-level sheets.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Payroll reports & exports",
       "body": "Generate payroll reports and export records for finance, compliance, or audit review.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Role-based access controls",
       "body": "Payroll data stays restricted to the roles that need it, with access controlled at the user level.",
       "image": "",
       "image_alt": "",
       "href": ""
      }
     ],
     "bg": "white",
     "anchor": "modules"
    }
   },
   {
    "id": "s-payroll-mana-4",
    "type": "compare",
    "data": {
     "heading": "What payroll processing looks like without dedicated software",
     "left_title": "Without payroll management software",
     "left_icon": "check",
     "left_items": [
      {
       "text": "Payroll calculated manually against a separate attendance sheet"
      },
      {
       "text": "Leave deductions reconciled by hand every pay cycle"
      },
      {
       "text": "Salary records duplicated between HR and finance"
      },
      {
       "text": "No single view of payroll across multiple properties"
      },
      {
       "text": "Payroll reports compiled manually before every audit"
      }
     ],
     "right_title": "With Firmity",
     "right_items": [
      {
       "text": "Payroll pulls attendance and leave data automatically"
      },
      {
       "text": "Leave and comp-off deductions calculated without manual work"
      },
      {
       "text": "One salary record shared between HR and payroll processing"
      },
      {
       "text": "Payroll visibility across every property from one platform"
      },
      {
       "text": "Payroll reports available on demand, not compiled at audit time"
      }
     ],
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-payroll-mana-5",
    "type": "features",
    "data": {
     "heading": "How it works",
     "intro": "Four steps from salary setup to a processed, reportable payroll run.",
     "style": "numbered",
     "columns": "4",
     "items": [
      {
       "title": "Set up salary records",
       "body": "Enter salary structure and bank details once per employee, linked to the same master record used elsewhere.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Sync attendance & leave",
       "body": "Attendance and leave balances feed into payroll automatically, without separate reconciliation.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Process payroll",
       "body": "Run payroll across properties from one platform, with deductions and allowances applied consistently.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Report & export",
       "body": "Pull payroll reports for finance or compliance whenever they're needed, not just at month-end.",
       "image": "",
       "image_alt": "",
       "href": ""
      }
     ],
     "bg": "white",
     "anchor": "how"
    }
   },
   {
    "id": "s-payroll-mana-6",
    "type": "table",
    "data": {
     "heading": "Payroll management software vs manual payroll processing",
     "intro": "Where manually reconciled payroll falls short, and where dedicated software picks it up.",
     "header": "Capability | Manual processing | Firmity",
     "rows": "Attendance-to-payroll link | Manually reconciled each cycle | Synced automatically\nLeave deductions | Calculated by hand | Applied from leave balances automatically\nSalary records | Duplicated across HR & finance | One record, shared\nMulti-property payroll | Separate sheets per site | One platform, every property\nPayroll reporting | Compiled manually before audits | Available on demand",
     "bg": "white",
     "anchor": "compare"
    }
   },
   {
    "id": "s-payroll-mana-7",
    "type": "text",
    "data": {
     "heading": "",
     "body": "<p>Go deeper on the full workflow in <a href=\"/payroll-automation-erp\">payroll automation ERP</a>, or see the related <a href=\"/employee-management-software\">employee management software</a>.</p>",
     "align": "left",
     "width": "narrow",
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-payroll-mana-8",
    "type": "features",
    "data": {
     "heading": "Why teams choose Firmity's payroll management software",
     "intro": "",
     "style": "plain",
     "columns": "2",
     "items": [
      {
       "title": "Accurate pay runs",
       "body": "Payroll reflects actual attendance and leave data, not a manually reconciled estimate.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Less manual deduction work",
       "body": "Leave and comp-off balances apply to payroll automatically, cycle after cycle.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "One source of truth",
       "body": "Salary records live against the same employee master used by attendance and HR.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Portfolio-wide payroll visibility",
       "body": "Run and review payroll across every property from a single platform.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Audit-ready records on demand",
       "body": "Payroll reports are exportable whenever finance or an auditor needs them.",
       "image": "",
       "image_alt": "",
       "href": ""
      }
     ],
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-payroll-mana-9",
    "type": "text",
    "data": {
     "heading": "",
     "body": "<p>Salary, attendance, and leave data all live against the same employee record, so payroll reflects what actually happened during the pay cycle — not a manually reconciled estimate.</p>",
     "align": "left",
     "width": "narrow",
     "bg": "grey",
     "anchor": ""
    }
   },
   {
    "id": "s-payroll-mana-10",
    "type": "cards",
    "data": {
     "heading": "Built for how your industry runs payroll",
     "intro": "",
     "columns": "3",
     "items": [
      {
       "kicker": "Manufacturing",
       "title": "Plants & factories",
       "body": "PPM scheduling, asset tracking, and breakdown management for production-critical equipment.",
       "href": "/industries/manufacturing",
       "cta": "See manufacturing"
      },
      {
       "kicker": "Educational",
       "title": "Campuses",
       "body": "Campus helpdesk, visitor management, and staff attendance in one system.",
       "href": "/industries/educational",
       "cta": "See educational"
      },
      {
       "kicker": "Residential",
       "title": "Estates & societies",
       "body": "Gate logs, resident complaints, and common area maintenance, tracked end to end.",
       "href": "/industries/residential",
       "cta": "See residential"
      }
     ],
     "bg": "white",
     "anchor": "industries"
    }
   },
   {
    "id": "s-payroll-mana-11",
    "type": "faq",
    "data": {
     "heading": "FAQ: Payroll management software common questions",
     "items": [
      {
       "q": "What is payroll management software?",
       "a": "Payroll management software is a digital solution that helps organizations manage employee salary records, payroll processes, attendance data, and related workforce information efficiently."
      },
      {
       "q": "How can businesses manage payroll more efficiently with software?",
       "a": "A payroll solution brings employee salary data, attendance details, deductions, and payment-related records into a structured workflow, helping HR teams handle payroll activities with less manual effort and better record accuracy."
      },
      {
       "q": "What features should payroll management software include?",
       "a": "Useful features include employee salary records, attendance integration, payroll processing, deductions and allowances, payroll reports, employee data management, and access controls."
      },
      {
       "q": "Why choose Firmity payroll management software?",
       "a": "Firmity helps organizations manage payroll-related processes alongside employee, attendance, facility, and operational workflows through a centralized platform."
      }
     ],
     "bg": "grey",
     "anchor": "faq"
    }
   },
   {
    "id": "s-payroll-mana-12",
    "type": "contact",
    "data": {
     "anchor": "contact"
    }
   }
  ]
 },
 "inventory-management-software": {
  "title": "Inventory Management Software",
  "settings": {
   "seo_title": "Inventory Management Software for Tracking & Managing Stock",
   "meta_description": "Manage inventory efficiently with Firmity. Track stock, spare parts, purchases, usage, and inventory records while improving visibility across facility operations.",
   "keywords": [
    "inventory management software",
    "stock management software"
   ],
   "og_image": "",
   "og_image_alt": "",
   "noindex": false,
   "schema_type": "Service",
   "breadcrumb_label": "Inventory Management Software",
   "breadcrumb_trail": [],
   "updated_on": ""
  },
  "blocks": [
   {
    "id": "s-inventory-ma-1",
    "type": "hero",
    "data": {
     "layout": "split",
     "eyebrow": "",
     "heading": "Inventory management software for tracking & managing stock.",
     "body": "Manage inventory efficiently with Firmity. Track stock, spare parts, purchases, usage, and inventory records while improving visibility across facility operations.",
     "image": "",
     "image_alt": "",
     "cta_label": "Book a walkthrough",
     "cta_href": "#contact",
     "cta2_label": "See what it does",
     "cta2_href": "#modules",
     "note": "Trusted by facility teams in manufacturing, education, and residential estates across India.",
     "anchor": ""
    }
   },
   {
    "id": "s-inventory-ma-2",
    "type": "text",
    "data": {
     "heading": "",
     "body": "<p><strong>Inventory management software</strong> tracks stock, spare parts, and purchases from requisition through to delivery, replacing spreadsheets and manual registers. Firmity's inventory management software connects procurement, stock, and distribution into one auditable workflow.</p>",
     "align": "left",
     "width": "narrow",
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-inventory-ma-3",
    "type": "features",
    "data": {
     "heading": "What Firmity's inventory management software covers",
     "intro": "From cataloguing an item to distributing it across sites, every step is tracked.",
     "style": "plain",
     "columns": "3",
     "items": [
      {
       "title": "Item cataloguing & specifications",
       "body": "Categorize items by category, sub-category, and variant attributes like colour, size, or type, with a minimum stock threshold set per item.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Vendor-wise rate cards",
       "body": "Contract-based pricing per vendor with a validity period, plus full vendor profiles — GST, PAN, bank details, and documents.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Purchase orders & approvals",
       "body": "Raise, approve, or reject purchase orders against a vendor's rate card, with searchable, exportable PO records.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Goods receipt (GRN)",
       "body": "Record full or partial deliveries against a PO, tracking received, pending, and previously-received quantities per item.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Stock tracking & low-stock alerts",
       "body": "A visual stock-level view per item, auto-flagged In Stock or Low Stock against a configured minimum threshold.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Stock ledger & item distribution",
       "body": "Every transaction — receipt, issue, adjustment — logged chronologically, with stock transferable across stores and properties.",
       "image": "",
       "image_alt": "",
       "href": ""
      }
     ],
     "bg": "white",
     "anchor": "modules"
    }
   },
   {
    "id": "s-inventory-ma-4",
    "type": "compare",
    "data": {
     "heading": "What stock control looks like without dedicated software",
     "left_title": "Without inventory management software",
     "left_icon": "check",
     "left_items": [
      {
       "text": "Stock levels tracked in a spreadsheet, updated after the fact"
      },
      {
       "text": "Purchase orders approved informally, with no audit trail"
      },
      {
       "text": "No way to tell what's low on stock until it runs out"
      },
      {
       "text": "Deliveries logged without linking back to the original PO"
      },
      {
       "text": "No visibility into stock moving between properties or sites"
      }
     ],
     "right_title": "With Firmity",
     "right_items": [
      {
       "text": "Stock levels visible in real time, flagged before they run low"
      },
      {
       "text": "Purchase orders tracked through a defined approval workflow"
      },
      {
       "text": "Low-stock alerts triggered automatically against set thresholds"
      },
      {
       "text": "Every delivery (GRN) traceable back to its purchase order"
      },
      {
       "text": "Stock transfers between stores and properties fully logged"
      }
     ],
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-inventory-ma-5",
    "type": "features",
    "data": {
     "heading": "How it works",
     "intro": "Four steps from cataloguing an item to tracking it across every site.",
     "style": "numbered",
     "columns": "4",
     "items": [
      {
       "title": "Catalogue items & set thresholds",
       "body": "Organize items by category and specification, and set minimum stock levels per item.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Set up vendor rate cards",
       "body": "Attach contract pricing per vendor so purchase orders draw from approved rates automatically.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Raise & receive purchase orders",
       "body": "Requisitions convert to POs, approvals are tracked, and GRNs record what's actually delivered.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Track stock & distribute",
       "body": "The stock ledger updates on every transaction, and items transfer across stores as needed.",
       "image": "",
       "image_alt": "",
       "href": ""
      }
     ],
     "bg": "white",
     "anchor": "how"
    }
   },
   {
    "id": "s-inventory-ma-6",
    "type": "table",
    "data": {
     "heading": "Inventory management software vs spreadsheet tracking",
     "intro": "Where a spreadsheet falls short, and where dedicated inventory management software picks it up.",
     "header": "Capability | Spreadsheet tracking | Firmity",
     "rows": "Stock visibility | Spreadsheet, updated after the fact | Real-time stock ledger\nLow-stock detection | Discovered when items run out | Auto-triggered threshold alerts\nPurchase order approval | Informal, no audit trail | Tracked approval workflow\nDelivery tracking (GRN) | Logged separately from the PO | Linked directly to its PO\nMulti-property stock transfer | Untracked | Logged item distribution",
     "bg": "white",
     "anchor": "compare"
    }
   },
   {
    "id": "s-inventory-ma-7",
    "type": "text",
    "data": {
     "heading": "",
     "body": "<p>Go deeper on the full workflow in <a href=\"/inventory-vendor-automation-erp\">inventory & vendor automation ERP</a>, or see how it fits into <a href=\"/erp-software\">ERP software</a>.</p>",
     "align": "left",
     "width": "narrow",
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-inventory-ma-8",
    "type": "features",
    "data": {
     "heading": "Why teams choose Firmity's inventory management software",
     "intro": "",
     "style": "plain",
     "columns": "2",
     "items": [
      {
       "title": "Fewer stock-outs",
       "body": "Low-stock alerts trigger automatically against a configured threshold, before an item actually runs out.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Faster procurement cycles",
       "body": "Purchase orders draw from pre-agreed vendor rate cards, cutting back-and-forth on pricing.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Full audit trail",
       "body": "Every requisition, PO, GRN, and stock movement is cross-referenced and traceable to its source.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Centralized multi-property visibility",
       "body": "See stock across every store and property from one platform, not separate site spreadsheets.",
       "image": "",
       "image_alt": "",
       "href": ""
      },
      {
       "title": "Scales with more vendors & stores",
       "body": "Add vendors, categories, and properties without outgrowing the system.",
       "image": "",
       "image_alt": "",
       "href": ""
      }
     ],
     "bg": "white",
     "anchor": ""
    }
   },
   {
    "id": "s-inventory-ma-9",
    "type": "text",
    "data": {
     "heading": "",
     "body": "<p>Requisitions, purchase orders, GRNs, and stock movements are all cross-referenced, so every stock-in is traceable back to its source — no reconciling separate registers at month-end.</p>",
     "align": "left",
     "width": "narrow",
     "bg": "grey",
     "anchor": ""
    }
   },
   {
    "id": "s-inventory-ma-10",
    "type": "cards",
    "data": {
     "heading": "Built for how your industry manages stock",
     "intro": "",
     "columns": "3",
     "items": [
      {
       "kicker": "Manufacturing",
       "title": "Plants & factories",
       "body": "PPM scheduling, asset tracking, and breakdown management for production-critical equipment.",
       "href": "/industries/manufacturing",
       "cta": "See manufacturing"
      },
      {
       "kicker": "Educational",
       "title": "Campuses",
       "body": "Campus helpdesk, visitor management, and staff attendance in one system.",
       "href": "/industries/educational",
       "cta": "See educational"
      },
      {
       "kicker": "Residential",
       "title": "Estates & societies",
       "body": "Gate logs, resident complaints, and common area maintenance, tracked end to end.",
       "href": "/industries/residential",
       "cta": "See residential"
      }
     ],
     "bg": "white",
     "anchor": "industries"
    }
   },
   {
    "id": "s-inventory-ma-11",
    "type": "faq",
    "data": {
     "heading": "FAQ: Inventory management software common questions",
     "items": [
      {
       "q": "What is inventory management software?",
       "a": "Inventory management software is a digital solution that helps businesses monitor stock, spare parts, materials, purchases, usage, and inventory records from a centralized platform."
      },
      {
       "q": "How can inventory software help control stock?",
       "a": "It provides better visibility into available items, consumption, stock movements, and replenishment requirements, helping teams maintain appropriate inventory levels and avoid unnecessary shortages."
      },
      {
       "q": "What capabilities should an inventory management system provide?",
       "a": "Look for capabilities such as stock tracking, item categorization, purchase management, stock movement records, spare parts tracking, low-stock alerts, usage monitoring, and inventory reporting."
      },
      {
       "q": "Why choose Firmity inventory management software?",
       "a": "Firmity helps organizations manage inventory and spare parts alongside assets, maintenance, and other facility operations, giving teams centralized control over stock-related activities."
      }
     ],
     "bg": "grey",
     "anchor": "faq"
    }
   },
   {
    "id": "s-inventory-ma-12",
    "type": "contact",
    "data": {
     "anchor": "contact"
    }
   }
  ]
 }
}
