// Server gate → Marketing Studio (Page builder editor).
import { redirect } from "next/navigation";
import { isBlogAuthed } from "@/src/lib/blog-guard";
import { canonical } from "@/src/lib/seo";
import { StudioShell } from "@/src/components/studio/studio-shell";
import { PageEditorClient } from "./editor-client";

export const dynamic = "force-dynamic";

export default async function PageEditorRoute() {
  if (!(await isBlogAuthed())) redirect("/blog-admin/login");
  const origin = canonical("/").replace(/\/$/, "");
  return (
    <StudioShell>
      <PageEditorClient origin={origin} />
    </StudioShell>
  );
}
