"use client";
// Page builder editor. Two tabs:
//   Sections — ordered list of blocks (add / reorder / duplicate / delete), each edited through the
//              schema-driven <BlockForm> (same BLOCKS definitions the server validates against).
//   Settings — URL (copyable), title/slug, SEO, breadcrumbs, structured-data type, footer label.
// Save never changes what is live unless the page is (or is being) published; drafts are invisible.

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowDown, ArrowLeft, ArrowUp, Check, ChevronDown, ChevronRight, Copy, CopyPlus, ExternalLink,
  Eye, Loader2, Plus, Save, Send, Trash2, X,
} from "lucide-react";
import {
  BLOCK_ORDER, BLOCKS, defaultBlock, EMPTY_SETTINGS, isReservedSlug, MAX_BLOCKS, newBlockId, pagePath, SCHEMA_TYPES,
  type BlockType, type Crumb, type PageBlock, type PageSettings,
} from "@/src/lib/page-blocks";
import { BlockForm, ImageField } from "@/src/components/studio/block-form";
import type { SitePage } from "@/src/lib/site-pages";

type Kind = "linked" | "footer";
type Status = "draft" | "published";
type Tab = "sections" | "settings";

const INPUT =
  "w-full rounded-lg border border-[#dbe5f0] bg-white px-3 py-2 text-[13px] text-[#1a202c] outline-none focus:border-[#2b6cb0] focus:ring-2 focus:ring-[#2b6cb0]/15";
const LABEL = "mb-1 block text-[12px] font-semibold text-[#4a5568]";
const HELP = "mt-1 text-[11px] text-[#a0aec0]";
const CARD = "rounded-2xl border border-[#dbe5f0] bg-white";

// Mirrors the DB slug rule (lowercase letters, digits, hyphens). Server re-validates.
function slugify(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function blockSummary(b: PageBlock): string {
  const d = b.data;
  for (const k of ["heading", "title", "quote", "left_title", "url"]) {
    const v = d[k];
    if (typeof v === "string" && v.trim()) return v.trim().slice(0, 70);
  }
  return "";
}

function CopyField({ value }: { value: string }) {
  const [done, setDone] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setDone(true);
      setTimeout(() => setDone(false), 1500);
    } catch (e) {
      console.warn("[PAGES_COPY_FAILED]", e);
      window.prompt("Copy this URL", value);
    }
  }
  return (
    <div className="flex gap-2">
      <input readOnly value={value} onFocus={(e) => e.currentTarget.select()} className={`${INPUT} bg-[#f8fafc] font-mono text-[12px]`} />
      <button type="button" onClick={copy} className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#dbe5f0] px-3 text-[12px] font-medium text-[#2b6cb0] hover:bg-[#eef3f9]">
        {done ? <Check size={14} className="text-green-600" /> : <Copy size={14} />} {done ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

function EditorInner({ origin }: { origin: string }) {
  const router = useRouter();
  const params = useSearchParams();
  const idParam = params.get("id");
  const kindParam: Kind = params.get("kind") === "footer" ? "footer" : "linked";

  const [loading, setLoading] = useState(Boolean(idParam));
  const [loadFailed, setLoadFailed] = useState(false);
  const [id, setId] = useState<string | null>(idParam);
  const [kind, setKind] = useState<Kind>(kindParam);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [footerLabel, setFooterLabel] = useState("");
  const [status, setStatus] = useState<Status>("draft");
  const [blocks, setBlocks] = useState<PageBlock[]>([]);
  const [settings, setSettings] = useState<PageSettings>(EMPTY_SETTINGS);
  const [keywordsText, setKeywordsText] = useState("");
  const [tab, setTab] = useState<Tab>("sections");
  const [openId, setOpenId] = useState<string | null>(null);
  const [picker, setPicker] = useState(false);
  const [saving, setSaving] = useState<null | "save" | "publish">(null);
  const [dirty, setDirty] = useState(false);
  const [msg, setMsg] = useState<{ kind: "error" | "ok"; text: string } | null>(null);

  // Load an existing page. A failed load leaves the editor unusable on purpose: saving over a page
  // we could not read would wipe it.
  useEffect(() => {
    if (!idParam) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`/api/blog-admin/pages/${idParam}`);
        if (res.status === 401) {
          router.push("/blog-admin/login");
          return;
        }
        const d = await res.json().catch(() => ({}));
        if (!res.ok || !d.page) throw new Error(d.error || "Could not load this page");
        if (cancelled) return;
        const p = d.page as SitePage;
        setId(p.id);
        setKind(p.kind);
        setTitle(p.title);
        setSlug(p.slug);
        setSlugTouched(true);
        setFooterLabel(p.footer_label ?? "");
        setStatus(p.status);
        setBlocks(p.blocks);
        setSettings(p.settings);
        setKeywordsText(p.settings.keywords.join(", "));
        setOpenId(null);
      } catch (e) {
        if (!cancelled) {
          setLoadFailed(true);
          setMsg({ kind: "error", text: e instanceof Error ? e.message : "Could not load this page" });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [idParam, router]);

  // Warn before losing unsaved work.
  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  const touch = useCallback(() => setDirty(true), []);

  const setBlockData = (blockId: string, data: Record<string, unknown>) => {
    setBlocks((prev) => prev.map((b) => (b.id === blockId ? { ...b, data } : b)));
    touch();
  };
  const moveBlock = (index: number, d: -1 | 1) => {
    setBlocks((prev) => {
      const j = index + d;
      if (j < 0 || j >= prev.length) return prev;
      const next = [...prev];
      [next[index], next[j]] = [next[j], next[index]];
      return next;
    });
    touch();
  };
  const removeBlock = (blockId: string) => {
    if (!confirm("Remove this section?")) return;
    setBlocks((prev) => prev.filter((b) => b.id !== blockId));
    touch();
  };
  const duplicateBlock = (index: number) => {
    setBlocks((prev) => {
      if (prev.length >= MAX_BLOCKS) return prev;
      const src = prev[index];
      const copy: PageBlock = { id: newBlockId(), type: src.type, data: JSON.parse(JSON.stringify(src.data)) };
      copy.data.anchor = ""; // anchors must stay unique
      const next = [...prev];
      next.splice(index + 1, 0, copy);
      setOpenId(copy.id);
      return next;
    });
    touch();
  };
  const addBlock = (type: BlockType) => {
    if (blocks.length >= MAX_BLOCKS) return;
    const b = defaultBlock(type);
    setBlocks((prev) => [...prev, b]);
    setOpenId(b.id);
    setPicker(false);
    touch();
  };

  const patchSettings = (p: Partial<PageSettings>) => {
    setSettings((prev) => ({ ...prev, ...p }));
    touch();
  };
  const setCrumb = (i: number, p: Partial<Crumb>) =>
    patchSettings({ breadcrumb_trail: settings.breadcrumb_trail.map((c, k) => (k === i ? { ...c, ...p } : c)) });

  const path = useMemo(() => (slug ? pagePath(kind, slug) : ""), [kind, slug]);
  const publicUrl = path ? `${origin}${path}` : "";

  async function save(nextStatus: Status) {
    setMsg(null);
    if (!title.trim()) {
      setMsg({ kind: "error", text: "Add a page title first." });
      setTab("settings");
      return;
    }
    if (kind === "linked" && !slug) {
      setMsg({ kind: "error", text: "Add a URL slug in Settings." });
      setTab("settings");
      return;
    }
    if (kind === "linked" && isReservedSlug(slug)) {
      setMsg({ kind: "error", text: `/${slug} is already used by the site. Choose a different URL slug.` });
      setTab("settings");
      return;
    }
    if (nextStatus === "published" && blocks.length === 0) {
      setMsg({ kind: "error", text: "Add at least one section before publishing." });
      return;
    }
    setSaving(nextStatus === "published" ? "publish" : "save");
    try {
      const body = {
        id: id ?? undefined,
        kind,
        slug,
        title: title.trim(),
        status: nextStatus,
        footer_label: kind === "footer" ? footerLabel.trim() || null : null,
        blocks,
        settings: { ...settings, keywords: keywordsText.split(",").map((k) => k.trim()).filter(Boolean) },
      };
      const res = await fetch("/api/blog-admin/pages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const d = await res.json().catch(() => ({}));
      if (res.status === 401) {
        router.push("/blog-admin/login");
        return;
      }
      if (!res.ok || !d.page) throw new Error(d.error || "Save failed");
      const p = d.page as SitePage;
      setId(p.id);
      setStatus(p.status);
      setSlug(p.slug);
      setBlocks(p.blocks); // server-normalised copy is the source of truth after a save
      setSettings(p.settings);
      setKeywordsText(p.settings.keywords.join(", "));
      setDirty(false);
      setMsg({
        kind: "ok",
        text:
          p.status === "published"
            ? kind === "footer"
              ? "Published. The footer page is live and the footer label is updated."
              : "Published. The page is live at its URL."
            : "Saved as draft. Nothing changed on the live site.",
      });
      if (!idParam) router.replace(`/blog-admin/pages/editor?id=${p.id}`);
    } catch (e) {
      console.error("[PAGES_SAVE_FAILED]", e);
      setMsg({ kind: "error", text: e instanceof Error ? e.message : "Save failed" });
    } finally {
      setSaving(null);
    }
  }

  if (loading) {
    return <div className="flex justify-center py-32 text-[#a0aec0]"><Loader2 className="h-6 w-6 animate-spin" /></div>;
  }
  // Existing page failed to load: do not render an empty editor that could overwrite it.
  if (loadFailed) {
    return (
      <div className="mx-auto max-w-xl px-6 py-20 text-center">
        <p className="text-[14px] text-red-600">{msg?.text}</p>
        <Link href="/blog-admin/pages" className="mt-3 inline-block text-[13px] font-medium text-[#2b6cb0]">← Back to pages</Link>
      </div>
    );
  }

  const busy = saving !== null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      {/* Top bar */}
      <div className="sticky top-0 z-20 -mx-4 mb-5 flex flex-wrap items-center gap-3 border-b border-[#e2e8f0] bg-[#f8fafc]/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        <Link href="/blog-admin/pages" className="inline-flex items-center gap-1.5 text-[13px] text-[#4a5568] hover:text-[#2b6cb0]"><ArrowLeft size={15} /> Pages</Link>
        <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${status === "published" ? "bg-green-50 text-green-700" : "bg-amber-50 text-amber-700"}`}>
          {status === "published" ? "Published" : "Draft"}
        </span>
        {kind === "footer" && <span className="rounded-full bg-[#eef3f9] px-2.5 py-0.5 text-[11px] font-semibold text-[#2b6cb0]">Footer page</span>}
        {dirty && <span className="text-[11px] font-medium text-amber-600">Unsaved changes</span>}
        <div className="ml-auto flex flex-wrap items-center gap-2">
          {id && (
            <a
              href={`/blog-admin/pages/preview/${id}`}
              target="_blank"
              rel="noreferrer"
              title={dirty ? "Preview shows the last saved version" : "Preview"}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#dbe5f0] bg-white px-3 py-2 text-[13px] text-[#4a5568] hover:bg-[#eef3f9]"
            >
              <Eye size={14} /> Preview
            </a>
          )}
          {status === "published" ? (
            <>
              <button type="button" disabled={busy} onClick={() => save("draft")} className="inline-flex items-center gap-1.5 rounded-lg border border-[#dbe5f0] bg-white px-3 py-2 text-[13px] text-[#4a5568] hover:bg-[#eef3f9] disabled:opacity-50">
                {saving === "save" ? <Loader2 size={14} className="animate-spin" /> : <X size={14} />} Unpublish
              </button>
              <button type="button" disabled={busy} onClick={() => save("published")} className="inline-flex items-center gap-1.5 rounded-lg bg-[#2b6cb0] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#1a56a0] disabled:opacity-50">
                {saving === "publish" ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />} Save &amp; update live
              </button>
            </>
          ) : (
            <>
              <button type="button" disabled={busy} onClick={() => save("draft")} className="inline-flex items-center gap-1.5 rounded-lg border border-[#dbe5f0] bg-white px-3 py-2 text-[13px] text-[#4a5568] hover:bg-[#eef3f9] disabled:opacity-50">
                {saving === "save" ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />} Save draft
              </button>
              <button type="button" disabled={busy} onClick={() => save("published")} className="inline-flex items-center gap-1.5 rounded-lg bg-[#2b6cb0] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#1a56a0] disabled:opacity-50">
                {saving === "publish" ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />} Publish
              </button>
            </>
          )}
        </div>
      </div>

      {msg && (
        <div role="status" className={`mb-5 rounded-xl border px-4 py-3 text-[13px] ${msg.kind === "error" ? "border-red-200 bg-red-50 text-red-700" : "border-green-200 bg-green-50 text-green-700"}`}>
          {msg.text}
        </div>
      )}

      {/* Title always visible */}
      <input
        value={title}
        onChange={(e) => {
          setTitle(e.target.value);
          if (kind === "linked" && !slugTouched && status !== "published") setSlug(slugify(e.target.value));
          touch();
        }}
        maxLength={160}
        placeholder="Page title"
        className="mb-4 w-full rounded-xl border border-transparent bg-transparent px-1 py-2 text-[26px] font-bold text-[#111d35] outline-none placeholder:text-[#cbd5e0] focus:border-[#dbe5f0] focus:bg-white focus:px-3"
      />

      {/* Tabs */}
      <div className="mb-5 flex gap-1 border-b border-[#e2e8f0]">
        {(["sections", "settings"] as Tab[]).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`-mb-px border-b-2 px-4 py-2 text-[13px] font-medium capitalize ${tab === t ? "border-[#2b6cb0] text-[#2b6cb0]" : "border-transparent text-[#718096] hover:text-[#2d3748]"}`}
          >
            {t === "sections" ? `Sections (${blocks.length})` : "Settings & SEO"}
          </button>
        ))}
      </div>

      {tab === "sections" && (
        <div className="space-y-3">
          {blocks.length === 0 && (
            <div className="rounded-2xl border border-dashed border-[#cbd5e0] bg-white py-12 text-center text-[14px] text-[#718096]">
              This page is empty. Add a section to start building.
            </div>
          )}

          {blocks.map((b, i) => {
            const def = BLOCKS[b.type];
            const open = openId === b.id;
            const summary = blockSummary(b);
            return (
              <div key={b.id} className={CARD}>
                <div className="flex items-center gap-2 px-3 py-2.5">
                  <button type="button" onClick={() => setOpenId(open ? null : b.id)} className="flex min-w-0 flex-1 items-center gap-2 text-left" aria-expanded={open}>
                    {open ? <ChevronDown size={16} className="shrink-0 text-[#718096]" /> : <ChevronRight size={16} className="shrink-0 text-[#718096]" />}
                    <span className="shrink-0 rounded-md bg-[#eef3f9] px-2 py-0.5 text-[11px] font-semibold text-[#2b6cb0]">{def.label}</span>
                    <span className="truncate text-[13px] text-[#4a5568]">{summary}</span>
                  </button>
                  <div className="flex shrink-0 items-center">
                    <button type="button" title="Move up" aria-label="Move up" onClick={() => moveBlock(i, -1)} disabled={i === 0} className="rounded p-1.5 text-[#718096] hover:bg-[#eef3f9] disabled:opacity-30"><ArrowUp size={14} /></button>
                    <button type="button" title="Move down" aria-label="Move down" onClick={() => moveBlock(i, 1)} disabled={i === blocks.length - 1} className="rounded p-1.5 text-[#718096] hover:bg-[#eef3f9] disabled:opacity-30"><ArrowDown size={14} /></button>
                    <button type="button" title="Duplicate" aria-label="Duplicate" onClick={() => duplicateBlock(i)} className="rounded p-1.5 text-[#718096] hover:bg-[#eef3f9]"><CopyPlus size={14} /></button>
                    <button type="button" title="Remove" aria-label="Remove" onClick={() => removeBlock(b.id)} className="rounded p-1.5 text-red-500 hover:bg-red-50"><Trash2 size={14} /></button>
                  </div>
                </div>
                {open && (
                  <div className="border-t border-[#eef3f9] p-4">
                    <p className="mb-4 text-[12px] text-[#a0aec0]">{def.description}</p>
                    <BlockForm block={b} onChange={(data) => setBlockData(b.id, data)} />
                  </div>
                )}
              </div>
            );
          })}

          {/* Add section */}
          {picker ? (
            <div className={`${CARD} p-4`}>
              <div className="mb-3 flex items-center justify-between">
                <p className="text-[13px] font-semibold text-[#111d35]">Choose a section</p>
                <button type="button" onClick={() => setPicker(false)} aria-label="Close" className="rounded p-1 text-[#718096] hover:bg-[#eef3f9]"><X size={15} /></button>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {BLOCK_ORDER.map((t) => (
                  <button key={t} type="button" onClick={() => addBlock(t)} className="rounded-xl border border-[#e2e8f0] p-3 text-left hover:border-[#2b6cb0] hover:bg-[#f5f9ff]">
                    <p className="text-[13px] font-semibold text-[#111d35]">{BLOCKS[t].label}</p>
                    <p className="mt-0.5 text-[11.5px] leading-snug text-[#718096]">{BLOCKS[t].description}</p>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <button
              type="button"
              disabled={blocks.length >= MAX_BLOCKS}
              onClick={() => setPicker(true)}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-[#a0b4cc] py-4 text-[13px] font-medium text-[#2b6cb0] hover:bg-[#eef3f9] disabled:opacity-50"
            >
              <Plus size={15} /> Add section {blocks.length >= MAX_BLOCKS && `(max ${MAX_BLOCKS})`}
            </button>
          )}
        </div>
      )}

      {tab === "settings" && (
        <div className="space-y-5">
          <div className={`${CARD} p-5`}>
            <h3 className="mb-3 text-[14px] font-bold text-[#111d35]">Page URL</h3>
            {publicUrl ? (
              <>
                <CopyField value={publicUrl} />
                <p className={HELP}>
                  {status === "published" ? "Live. " : "Not public until published. "}
                  {kind === "linked" ? "Paste this into a blog post or another page to link here." : "Footer pages keep their fixed URL."}
                  {status === "published" && (
                    <a href={path} target="_blank" rel="noreferrer" className="ml-2 inline-flex items-center gap-1 text-[#2b6cb0] hover:underline">Open <ExternalLink size={11} /></a>
                  )}
                </p>
              </>
            ) : (
              <p className="text-[12.5px] text-[#718096]">Enter a URL slug below to get the link.</p>
            )}
            {kind === "linked" ? (
              <label className="mt-4 block">
                <span className={LABEL}>URL slug</span>
                <div className="flex items-center gap-1 text-[13px] text-[#718096]">
                  <span>/</span>
                  <input
                    className={INPUT}
                    value={slug}
                    maxLength={80}
                    onChange={(e) => {
                      setSlug(slugify(e.target.value));
                      setSlugTouched(true);
                      touch();
                    }}
                    placeholder="my-page"
                  />
                </div>
                {slug && isReservedSlug(slug) && <p className="mt-1 text-[11px] font-medium text-red-600">/{slug} is already used by the site. Choose a different URL.</p>}
                {status === "published" && <p className="mt-1 text-[11px] font-medium text-amber-600">Changing the slug of a published page breaks existing links to it.</p>}
              </label>
            ) : (
              <label className="mt-4 block">
                <span className={LABEL}>Footer link text</span>
                <input className={INPUT} value={footerLabel} maxLength={60} onChange={(e) => { setFooterLabel(e.target.value); touch(); }} placeholder="Leave blank to use the page title" />
                <p className={HELP}>Shown in the footer&apos;s Company column, in the page&apos;s current position.</p>
              </label>
            )}
          </div>

          <div className={`${CARD} space-y-4 p-5`}>
            <h3 className="text-[14px] font-bold text-[#111d35]">Search & sharing</h3>
            <label className="block">
              <span className={LABEL}>SEO title</span>
              <input className={INPUT} value={settings.seo_title} maxLength={120} onChange={(e) => patchSettings({ seo_title: e.target.value })} placeholder={title || "Defaults to the page title"} />
              <p className={HELP}>{(settings.seo_title || title).length}/60 characters recommended. &quot;| Firmity&quot; is added automatically.</p>
            </label>
            <label className="block">
              <span className={LABEL}>Meta description</span>
              <textarea className={`${INPUT} min-h-[72px]`} value={settings.meta_description} maxLength={320} onChange={(e) => patchSettings({ meta_description: e.target.value })} />
              <p className={HELP}>{settings.meta_description.length}/160 characters recommended. Blank = the first paragraph on the page.</p>
            </label>
            <label className="block">
              <span className={LABEL}>Keywords</span>
              <input className={INPUT} value={keywordsText} onChange={(e) => { setKeywordsText(e.target.value); touch(); }} placeholder="comma, separated" />
            </label>
            <ImageField
              field={{ k: "og_image", label: "Social share image", t: "image" }}
              data={settings as unknown as Record<string, unknown>}
              onPatch={(p) => patchSettings(p as Partial<PageSettings>)}
            />
            <label className="flex items-center gap-2 text-[13px] text-[#4a5568]">
              <input type="checkbox" checked={settings.noindex} onChange={(e) => patchSettings({ noindex: e.target.checked })} />
              Hide from search engines (noindex). Also leaves it out of the sitemap and llms.txt.
            </label>
          </div>

          <div className={`${CARD} space-y-4 p-5`}>
            <h3 className="text-[14px] font-bold text-[#111d35]">Breadcrumbs & structured data</h3>
            <label className="block">
              <span className={LABEL}>Last breadcrumb label</span>
              <input className={INPUT} value={settings.breadcrumb_label} maxLength={80} onChange={(e) => patchSettings({ breadcrumb_label: e.target.value })} placeholder={title || "Defaults to the page title"} />
            </label>
            <div>
              <span className={LABEL}>Parent pages between Home and this page</span>
              <div className="space-y-2">
                {settings.breadcrumb_trail.map((c, i) => (
                  <div key={i} className="flex gap-2">
                    <input className={INPUT} value={c.label} maxLength={80} onChange={(e) => setCrumb(i, { label: e.target.value })} placeholder="Label (e.g. Resources)" />
                    <input className={INPUT} value={c.href} onChange={(e) => setCrumb(i, { href: e.target.value })} placeholder="/path or https://" />
                    <button type="button" aria-label="Remove" onClick={() => patchSettings({ breadcrumb_trail: settings.breadcrumb_trail.filter((_, k) => k !== i) })} className="rounded p-2 text-red-500 hover:bg-red-50"><Trash2 size={14} /></button>
                  </div>
                ))}
              </div>
              {settings.breadcrumb_trail.length < 4 && (
                <button type="button" onClick={() => patchSettings({ breadcrumb_trail: [...settings.breadcrumb_trail, { label: "", href: "" }] })} className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[#a0b4cc] px-3 py-1.5 text-[12px] font-medium text-[#2b6cb0] hover:bg-[#eef3f9]">
                  <Plus size={13} /> Add parent
                </button>
              )}
              <p className={HELP}>Rows with a blank label or link are dropped on save. The same trail feeds the BreadcrumbList structured data.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className={LABEL}>Structured data type</span>
                <select className={INPUT} value={settings.schema_type} onChange={(e) => patchSettings({ schema_type: e.target.value as PageSettings["schema_type"] })}>
                  {SCHEMA_TYPES.map((s) => <option key={s.v} value={s.v}>{s.l}</option>)}
                </select>
                <p className={HELP}>FAQ structured data is added automatically from any FAQ sections.</p>
              </label>
              <label className="block">
                <span className={LABEL}>&quot;Updated on&quot; date (optional)</span>
                <input type="date" className={INPUT} value={settings.updated_on} onChange={(e) => patchSettings({ updated_on: e.target.value })} />
                <p className={HELP}>Shown under the heading and used as dateModified. Only set it when content really changed.</p>
              </label>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function PageEditorClient({ origin }: { origin: string }) {
  return (
    <Suspense fallback={<div className="flex justify-center py-32 text-[#a0aec0]"><Loader2 className="h-6 w-6 animate-spin" /></div>}>
      <EditorInner origin={origin} />
    </Suspense>
  );
}
