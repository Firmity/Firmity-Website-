"use client";
// Link dialog for the rich-text editor (blog posts and page-builder text blocks). Replaces window.prompt:
// type/paste any URL, or pick a page from the site (studio pages, product pages, site pages, blog posts)
// so editors can internally link without remembering URLs. Picked pages are inserted as site paths
// (/p/my-page), which keeps links working across domains and previews.

import { useEffect, useMemo, useRef, useState } from "react";
import { Loader2, Search, X } from "lucide-react";

interface LinkOption {
  group: string;
  label: string;
  path: string;
}

// Fetched once per page load; the list changes rarely and the dialog can open many times while editing.
let linksPromise: Promise<LinkOption[]> | null = null;
function loadLinks(): Promise<LinkOption[]> {
  if (!linksPromise) {
    linksPromise = fetch("/api/blog-admin/pages/links")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`status ${r.status}`))))
      .then((d: { links?: LinkOption[] }) => (Array.isArray(d.links) ? d.links : []))
      .catch((err) => {
        console.warn("[LINK_PICKER_FAILED]", err instanceof Error ? err.message : err);
        linksPromise = null; // retry next time the dialog opens
        throw err;
      });
  }
  return linksPromise;
}

const GROUP_ORDER = ["Studio pages", "Product pages", "Site pages", "Blog posts"];

export function LinkDialog({
  initialUrl,
  onSubmit,
  onClose,
}: {
  initialUrl: string;
  /** Called with the chosen URL; an empty string means "remove the link". */
  onSubmit: (url: string) => void;
  onClose: () => void;
}) {
  const [url, setUrl] = useState(initialUrl || "");
  const [query, setQuery] = useState("");
  const [options, setOptions] = useState<LinkOption[] | null>(null);
  const [failed, setFailed] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
    inputRef.current?.select();
    let cancelled = false;
    loadLinks()
      .then((l) => {
        if (!cancelled) setOptions(l);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const grouped = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = (options ?? []).filter((o) => !q || o.label.toLowerCase().includes(q) || o.path.toLowerCase().includes(q));
    return GROUP_ORDER.map((g) => ({ group: g, items: filtered.filter((o) => o.group === g).slice(0, 40) })).filter((g) => g.items.length > 0);
  }, [options, query]);

  function submit(value: string) {
    const v = value.trim();
    // Same targets the page builder accepts: site path, #anchor, http(s), mailto, tel. Anything else is
    // treated as a domain typed without a scheme.
    if (v && !/^(\/|#|https?:\/\/|mailto:|tel:)/i.test(v)) onSubmit(`https://${v}`);
    else onSubmit(v);
  }

  return (
    <div
      className="fixed inset-0 z-[300] flex items-start justify-center bg-black/40 p-4 pt-[12vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Insert link"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-2xl border border-[#dbe5f0] bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-[#eef3f9] px-4 py-3">
          <p className="text-[14px] font-bold text-[#111d35]">Link</p>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded p-1 text-[#718096] hover:bg-[#eef3f9]"><X size={16} /></button>
        </div>
        <form
          className="space-y-3 p-4"
          onSubmit={(e) => {
            e.preventDefault();
            submit(url);
          }}
        >
          <label className="block">
            <span className="mb-1 block text-[12px] font-semibold text-[#4a5568]">URL</span>
            <input
              ref={inputRef}
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://… or /p/my-page"
              className="w-full rounded-lg border border-[#dbe5f0] px-3 py-2 text-[13px] outline-none focus:border-[#2b6cb0] focus:ring-2 focus:ring-[#2b6cb0]/15"
            />
          </label>

          <div>
            <span className="mb-1 block text-[12px] font-semibold text-[#4a5568]">Or link to a page on this site</span>
            <div className="relative mb-2">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a0aec0]" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") e.preventDefault(); // Enter in the search box must not submit the URL form
                }}
                placeholder="Search pages and posts"
                className="w-full rounded-lg border border-[#dbe5f0] py-2 pl-8 pr-3 text-[13px] outline-none focus:border-[#2b6cb0]"
              />
            </div>
            <div className="max-h-60 overflow-y-auto rounded-lg border border-[#eef3f9]">
              {options === null && !failed && <div className="flex justify-center py-6 text-[#a0aec0]"><Loader2 className="h-5 w-5 animate-spin" /></div>}
              {failed && <p className="px-3 py-4 text-[12px] text-[#718096]">Could not load the page list. You can still type a URL above.</p>}
              {options !== null && grouped.length === 0 && <p className="px-3 py-4 text-[12px] text-[#718096]">No matching pages.</p>}
              {grouped.map((g) => (
                <div key={g.group}>
                  <p className="sticky top-0 bg-[#f8fafc] px-3 py-1 text-[10.5px] font-bold uppercase tracking-wide text-[#a0aec0]">{g.group}</p>
                  {g.items.map((o) => (
                    <button
                      key={`${g.group}${o.path}`}
                      type="button"
                      onClick={() => submit(o.path)}
                      className="flex w-full items-center justify-between gap-3 px-3 py-2 text-left hover:bg-[#f5f9ff]"
                    >
                      <span className="truncate text-[13px] text-[#1a202c]">{o.label}</span>
                      <span className="shrink-0 truncate text-[11px] text-[#a0aec0]">{o.path}</span>
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <button type="button" onClick={() => onSubmit("")} disabled={!initialUrl} className="text-[12px] font-medium text-red-600 hover:underline disabled:opacity-30 disabled:no-underline">
              Remove link
            </button>
            <div className="flex gap-2">
              <button type="button" onClick={onClose} className="rounded-lg border border-[#dbe5f0] px-3 py-2 text-[13px] text-[#4a5568] hover:bg-[#f8fafc]">Cancel</button>
              <button type="submit" className="rounded-lg bg-[#2b6cb0] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#1a56a0]">Apply</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
