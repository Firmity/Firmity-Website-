"use client";
// Schema-driven form for one page-builder block. The fields come from BLOCKS[type] in lib/page-blocks.ts —
// the same definition the server validates against — so adding a field there adds it here and to the
// save-time validation in one edit.

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowDown, ArrowUp, ImagePlus, Loader2, Plus, Trash2, X } from "lucide-react";
import { BG_OPTIONS, BLOCKS, type AnyField, type FieldDef, type ListDef, type PageBlock } from "@/src/lib/page-blocks";

// Client-only (Tiptap touches the DOM) — same editor the blog uses, so links, images and tables behave identically.
const RichEditor = dynamic(() => import("@/src/components/blog/rich-editor").then((m) => m.RichEditor), {
  ssr: false,
  loading: () => <div className="h-[320px] rounded-xl border border-[#dbe5f0] bg-white" />,
});

type Data = Record<string, unknown>;

const LABEL = "mb-1 block text-[12px] font-semibold text-[#4a5568]";
const INPUT =
  "w-full rounded-lg border border-[#dbe5f0] bg-white px-3 py-2 text-[13px] text-[#1a202c] outline-none focus:border-[#2b6cb0] focus:ring-2 focus:ring-[#2b6cb0]/15";
const HELP = "mt-1 text-[11px] text-[#a0aec0]";

const asStr = (v: unknown): string => (typeof v === "string" ? v : "");

export function ImageField({
  field, data, onPatch,
}: {
  field: FieldDef; data: Data; onPatch: (patch: Data) => void;
}) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const url = asStr(data[field.k]);
  const altKey = `${field.k}_alt`;

  async function upload(file: File) {
    setBusy(true);
    setErr("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/blog-admin/upload", { method: "POST", body: fd });
      const d = await res.json().catch(() => ({}));
      if (!res.ok || !d.url) throw new Error(d.error || "Upload failed");
      onPatch({ [field.k]: d.url });
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <span className={LABEL}>{field.label}</span>
      <div className="flex items-start gap-3">
        <div className="flex h-20 w-28 flex-shrink-0 items-center justify-center overflow-hidden rounded-lg border border-dashed border-[#cbd5e0] bg-[#f8fafc]">
          {url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={url} alt="" className="h-full w-full object-cover" />
          ) : (
            <ImagePlus size={20} className="text-[#a0aec0]" />
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={busy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#dbe5f0] bg-white px-3 py-1.5 text-[12px] font-medium text-[#2b6cb0] hover:bg-[#eef3f9] disabled:opacity-50"
            >
              {busy ? <Loader2 size={13} className="animate-spin" /> : <ImagePlus size={13} />} {url ? "Replace" : "Upload"}
            </button>
            {url && (
              <button
                type="button"
                onClick={() => onPatch({ [field.k]: "", [altKey]: "" })}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-[12px] text-red-600 hover:bg-red-50"
              >
                <X size={13} /> Remove
              </button>
            )}
          </div>
          <input
            className={INPUT}
            value={asStr(data[altKey])}
            onChange={(e) => onPatch({ [altKey]: e.target.value })}
            placeholder="Alt text: describe the image for search engines and screen readers"
            maxLength={200}
          />
          {url && !asStr(data[altKey]).trim() && <p className="text-[11px] font-medium text-amber-600">Add alt text: it helps accessibility and image search.</p>}
          {err && <p className="text-[11px] text-red-600">{err}</p>}
        </div>
      </div>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) upload(f);
          e.target.value = "";
        }}
      />
    </div>
  );
}

function ScalarField({ field, data, onPatch, blockId }: { field: FieldDef; data: Data; onPatch: (patch: Data) => void; blockId: string }) {
  const value = data[field.k];
  switch (field.t) {
    case "image":
      return <ImageField field={field} data={data} onPatch={onPatch} />;
    case "richtext":
      return (
        <div>
          <span className={LABEL}>{field.label}</span>
          <RichEditor key={`${blockId}-${field.k}`} value={asStr(value)} onChange={(html) => onPatch({ [field.k]: html })} />
        </div>
      );
    case "textarea":
      return (
        <label className="block">
          <span className={LABEL}>{field.label}</span>
          <textarea
            className={`${INPUT} min-h-[84px] resize-y`}
            value={asStr(value)}
            maxLength={field.max}
            placeholder={field.placeholder}
            onChange={(e) => onPatch({ [field.k]: e.target.value })}
          />
          {field.help && <p className={HELP}>{field.help}</p>}
        </label>
      );
    case "select":
      return (
        <label className="block">
          <span className={LABEL}>{field.label}</span>
          <select className={INPUT} value={asStr(value) || String(field.def ?? "")} onChange={(e) => onPatch({ [field.k]: e.target.value })}>
            {(field.options ?? []).map((o) => (
              <option key={o.v} value={o.v}>{o.l}</option>
            ))}
          </select>
        </label>
      );
    case "toggle":
      return (
        <label className="flex items-center gap-2 text-[13px] text-[#4a5568]">
          <input type="checkbox" checked={value === true} onChange={(e) => onPatch({ [field.k]: e.target.checked })} /> {field.label}
        </label>
      );
    default:
      return (
        <label className="block">
          <span className={LABEL}>{field.label}</span>
          <input
            className={INPUT}
            value={asStr(value)}
            maxLength={field.max}
            placeholder={field.placeholder}
            inputMode={field.t === "url" ? "url" : undefined}
            onChange={(e) => onPatch({ [field.k]: e.target.value })}
          />
          {field.help && <p className={HELP}>{field.help}</p>}
        </label>
      );
  }
}

function ListField({ field, data, onPatch, blockId }: { field: ListDef; data: Data; onPatch: (patch: Data) => void; blockId: string }) {
  const items = (Array.isArray(data[field.k]) ? (data[field.k] as Data[]) : []).map((i) => i ?? {});
  const set = (next: Data[]) => onPatch({ [field.k]: next });
  const move = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    set(next);
  };
  return (
    <div>
      <span className={LABEL}>
        {field.label} <span className="font-normal text-[#a0aec0]">({items.length}/{field.max})</span>
      </span>
      <div className="space-y-3">
        {items.map((item, i) => (
          <div key={i} className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-[#718096]">{field.itemLabel} {i + 1}</span>
              <div className="flex items-center gap-0.5">
                <button type="button" title="Move up" aria-label="Move up" onClick={() => move(i, -1)} disabled={i === 0} className="rounded p-1 text-[#718096] hover:bg-white disabled:opacity-30"><ArrowUp size={14} /></button>
                <button type="button" title="Move down" aria-label="Move down" onClick={() => move(i, 1)} disabled={i === items.length - 1} className="rounded p-1 text-[#718096] hover:bg-white disabled:opacity-30"><ArrowDown size={14} /></button>
                <button type="button" title="Remove" aria-label="Remove" onClick={() => set(items.filter((_, k) => k !== i))} className="rounded p-1 text-red-500 hover:bg-red-50"><Trash2 size={14} /></button>
              </div>
            </div>
            <div className="space-y-3">
              {field.item.map((f) => (
                <ScalarField
                  key={f.k}
                  field={f}
                  data={item}
                  blockId={`${blockId}-${field.k}-${i}`}
                  onPatch={(patch) => set(items.map((it, k) => (k === i ? { ...it, ...patch } : it)))}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      {items.length < field.max && (
        <button
          type="button"
          onClick={() => set([...items, {}])}
          className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[#a0b4cc] px-3 py-1.5 text-[12px] font-medium text-[#2b6cb0] hover:bg-[#eef3f9]"
        >
          <Plus size={13} /> Add {field.itemLabel.toLowerCase()}
        </button>
      )}
    </div>
  );
}

export function BlockForm({ block, onChange }: { block: PageBlock; onChange: (data: Data) => void }) {
  const def = BLOCKS[block.type];
  const patch = (p: Data) => onChange({ ...block.data, ...p });
  const renderField = (f: AnyField) =>
    f.t === "list" ? (
      <ListField key={f.k} field={f} data={block.data} onPatch={patch} blockId={block.id} />
    ) : (
      <ScalarField key={f.k} field={f} data={block.data} onPatch={patch} blockId={block.id} />
    );

  return (
    <div className="space-y-4">
      {def.fields.length === 0 && <p className="text-[12.5px] text-[#718096]">{def.description}</p>}
      {def.fields.map(renderField)}
      <div className="grid gap-3 border-t border-[#eef3f9] pt-4 sm:grid-cols-2">
        {def.background !== false && (
          <label className="block">
            <span className={LABEL}>Background</span>
            <select className={INPUT} value={asStr(block.data.bg) || "white"} onChange={(e) => patch({ bg: e.target.value })}>
              {BG_OPTIONS.map((o) => (
                <option key={o.v} value={o.v}>{o.l}</option>
              ))}
            </select>
          </label>
        )}
        <label className="block">
          <span className={LABEL}>Section ID (for #links)</span>
          <input
            className={INPUT}
            value={asStr(block.data.anchor)}
            onChange={(e) => patch({ anchor: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 41) })}
            placeholder="e.g. pricing"
          />
          <p className={HELP}>Link to this section with #{asStr(block.data.anchor) || "section-id"}</p>
        </label>
      </div>
    </div>
  );
}
