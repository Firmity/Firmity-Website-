"use client";
// Marketing Studio → Pages. Two sections:
//   • Footer pages: the nine fixed product pages in the footer's Company column.
//   • Linked pages: unlimited pages reachable only through links (blog posts, other pages).

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Copy, ExternalLink, Eye, EyeOff, Loader2, Pencil, Plus, RotateCcw, Trash2, Wand2 } from "lucide-react";
import { FOOTER_PAGES, pagePath } from "@/src/lib/page-blocks";
import type { SitePageSummary } from "@/src/lib/site-pages";

type Notice = { kind: "error" | "ok"; text: string } | null;

function CopyButton({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setTimeout(() => setDone(false), 1500);
    } catch (e) {
      console.warn("[PAGES_COPY_FAILED]", e);
      window.prompt("Copy this URL", text);
    }
  }
  return (
    <button type="button" onClick={copy} title="Copy URL" aria-label="Copy URL" className="rounded-lg p-2 text-[#718096] hover:bg-[#eef3f9]">
      {done ? <Check size={15} className="text-green-600" /> : <Copy size={15} />}
    </button>
  );
}

function StatusBadge({ status }: { status: "draft" | "published" }) {
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${status === "published" ? "bg-green-50 text-green-700" : "bg-amber-50 text-amber-700"}`}>
      {status === "published" ? "Published" : "Draft"}
    </span>
  );
}

export function PagesClient({ origin }: { origin: string }) {
  const router = useRouter();
  const [pages, setPages] = useState<SitePageSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const [notice, setNotice] = useState<Notice>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/blog-admin/pages");
      if (res.status === 401) {
        router.push("/blog-admin/login");
        return;
      }
      const d = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(d.error || "Could not load pages");
      setPages(Array.isArray(d.pages) ? d.pages : []);
      setNotice(null);
    } catch (e) {
      setNotice({ kind: "error", text: e instanceof Error ? e.message : "Could not load pages" });
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    load();
  }, [load]);

  async function call(key: string, fn: () => Promise<Response>, okText?: string): Promise<boolean> {
    setBusy(key);
    try {
      const res = await fn();
      const d = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(d.error || "Request failed");
      if (okText) setNotice({ kind: "ok", text: okText });
      await load();
      return true;
    } catch (e) {
      setNotice({ kind: "error", text: e instanceof Error ? e.message : "Request failed" });
      return false;
    } finally {
      setBusy(null);
    }
  }

  const toggle = (p: SitePageSummary) =>
    call(p.id, () =>
      fetch(`/api/blog-admin/pages/${p.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: p.status === "published" ? "draft" : "published" }),
      }),
    );

  function remove(p: SitePageSummary, footer: boolean) {
    const msg = footer
      ? "Reset this footer page to the built-in version? Your studio version will be deleted permanently."
      : "Delete this page permanently? Its URL will stop working, and links to it will 404.";
    if (!confirm(msg)) return;
    return call(p.id, () => fetch(`/api/blog-admin/pages/${p.id}`, { method: "DELETE" }), footer ? "Footer page reset to the built-in version." : "Page deleted.");
  }

  async function startFromCurrent(slug: string) {
    setBusy(slug);
    try {
      const res = await fetch("/api/blog-admin/pages/seed", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug }),
      });
      const d = await res.json().catch(() => ({}));
      if (!res.ok || !d.page?.id) throw new Error(d.error || "Could not create the draft");
      router.push(`/blog-admin/pages/editor?id=${d.page.id}`);
    } catch (e) {
      setNotice({ kind: "error", text: e instanceof Error ? e.message : "Could not create the draft" });
      setBusy(null);
    }
  }

  const footerRows = pages.filter((p) => p.kind === "footer");
  const linked = pages.filter((p) => p.kind === "linked");

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-bold text-[#111d35]">Pages</h1>
          <p className="text-[13px] text-[#718096]">Build pages with sections and layouts. Link them from blog posts or other pages.</p>
        </div>
        <Link href="/blog-admin/pages/editor?kind=linked" className="inline-flex items-center gap-2 rounded-lg bg-[#2b6cb0] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#1a56a0]">
          <Plus size={15} /> New linked page
        </Link>
      </div>

      {notice && (
        <div role="status" className={`mb-6 rounded-xl border px-4 py-3 text-[13px] ${notice.kind === "error" ? "border-red-200 bg-red-50 text-red-700" : "border-green-200 bg-green-50 text-green-700"}`}>
          {notice.text}
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-20 text-[#a0aec0]"><Loader2 className="h-6 w-6 animate-spin" /></div>
      ) : (
        <>
          <section className="mb-10">
            <h2 className="text-[15px] font-bold text-[#111d35]">Footer pages <span className="font-normal text-[#a0aec0]">({footerRows.length}/9)</span></h2>
            <p className="mb-3 mt-1 text-[12.5px] text-[#718096]">
              Fixed to these nine URLs, shown in the footer&apos;s Company column. The website keeps showing the built-in page until you <b>publish</b> a studio version.
            </p>
            <div className="divide-y divide-[#eef3f9] overflow-hidden rounded-2xl border border-[#dbe5f0] bg-white">
              {FOOTER_PAGES.map((slot) => {
                const row = footerRows.find((r) => r.slug === slot.slug);
                const path = pagePath("footer", slot.slug);
                return (
                  <div key={slot.slug} className="flex flex-wrap items-center gap-3 px-4 py-3">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[14px] font-medium text-[#111d35]">{row?.footer_label?.trim() || row?.title || slot.label}</p>
                      <p className="truncate text-[12px] text-[#a0aec0]">{path}</p>
                    </div>
                    {row ? <StatusBadge status={row.status} /> : <span className="rounded-full bg-[#f1f5f9] px-2.5 py-0.5 text-[11px] font-semibold text-[#718096]">Built-in</span>}
                    <div className="flex items-center">
                      {!row ? (
                        <button
                          type="button"
                          disabled={busy === slot.slug}
                          onClick={() => startFromCurrent(slot.slug)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#dbe5f0] px-3 py-1.5 text-[12px] font-medium text-[#2b6cb0] hover:bg-[#eef3f9] disabled:opacity-50"
                        >
                          {busy === slot.slug ? <Loader2 size={13} className="animate-spin" /> : <Wand2 size={13} />} Start from current page
                        </button>
                      ) : (
                        <>
                          <CopyButton text={`${origin}${path}`} />
                          <Link href={`/blog-admin/pages/editor?id=${row.id}`} title="Edit" aria-label="Edit" className="rounded-lg p-2 text-[#718096] hover:bg-[#eef3f9]"><Pencil size={15} /></Link>
                          <button type="button" disabled={busy === row.id} onClick={() => toggle(row)} title={row.status === "published" ? "Unpublish" : "Publish"} aria-label={row.status === "published" ? "Unpublish" : "Publish"} className="rounded-lg p-2 text-[#718096] hover:bg-[#eef3f9] disabled:opacity-50">
                            {row.status === "published" ? <EyeOff size={15} /> : <Eye size={15} />}
                          </button>
                          <button type="button" disabled={busy === row.id} onClick={() => remove(row, true)} title="Reset to built-in page" aria-label="Reset to built-in page" className="rounded-lg p-2 text-red-500 hover:bg-red-50 disabled:opacity-50"><RotateCcw size={15} /></button>
                        </>
                      )}
                      <a href={path} target="_blank" rel="noreferrer" title="Open live page" aria-label="Open live page" className="rounded-lg p-2 text-[#718096] hover:bg-[#eef3f9]"><ExternalLink size={15} /></a>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section>
            <h2 className="text-[15px] font-bold text-[#111d35]">Linked pages <span className="font-normal text-[#a0aec0]">({linked.length})</span></h2>
            <p className="mb-3 mt-1 text-[12.5px] text-[#718096]">Not shown in the menu, footer or search. Only reachable through links you add (blog posts, other pages).</p>
            {linked.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#cbd5e0] bg-white py-12 text-center">
                <p className="text-[14px] text-[#718096]">No linked pages yet.</p>
                <Link href="/blog-admin/pages/editor?kind=linked" className="mt-2 inline-block text-[13px] font-medium text-[#2b6cb0]">Create your first page →</Link>
              </div>
            ) : (
              <div className="divide-y divide-[#eef3f9] overflow-hidden rounded-2xl border border-[#dbe5f0] bg-white">
                {linked.map((p) => (
                  <div key={p.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[14px] font-medium text-[#111d35]">{p.title}</p>
                      <p className="truncate text-[12px] text-[#a0aec0]">{p.path}{p.noindex ? " · noindex" : ""}</p>
                    </div>
                    <StatusBadge status={p.status} />
                    <div className="flex items-center">
                      <CopyButton text={`${origin}${p.path}`} />
                      <Link href={`/blog-admin/pages/editor?id=${p.id}`} title="Edit" aria-label="Edit" className="rounded-lg p-2 text-[#718096] hover:bg-[#eef3f9]"><Pencil size={15} /></Link>
                      <button type="button" disabled={busy === p.id} onClick={() => toggle(p)} title={p.status === "published" ? "Unpublish" : "Publish"} aria-label={p.status === "published" ? "Unpublish" : "Publish"} className="rounded-lg p-2 text-[#718096] hover:bg-[#eef3f9] disabled:opacity-50">
                        {p.status === "published" ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                      <button type="button" disabled={busy === p.id} onClick={() => remove(p, false)} title="Delete" aria-label="Delete" className="rounded-lg p-2 text-red-500 hover:bg-red-50 disabled:opacity-50"><Trash2 size={15} /></button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
