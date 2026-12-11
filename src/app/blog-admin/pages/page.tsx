// Server gate → Marketing Studio (Pages list: 9 footer pages + linked pages).
import { redirect } from "next/navigation";
import { isBlogAuthed } from "@/src/lib/blog-guard";
import { canonical } from "@/src/lib/seo";
import { StudioShell } from "@/src/components/studio/studio-shell";
import { PagesClient } from "./pages-client";

export const dynamic = "force-dynamic";

export default async function PagesRoute() {
  if (!(await isBlogAuthed())) redirect("/blog-admin/login");
  // Public site origin from server config (not window.location), so copied URLs are the real ones even when the Studio is opened on another host.
  const origin = canonical("/").replace(/\/$/, "");
  return (
    <StudioShell>
      <PagesClient origin={origin} />
    </StudioShell>
  );
}
