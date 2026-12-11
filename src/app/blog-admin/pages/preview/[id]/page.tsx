// Authenticated draft preview: renders the saved page exactly as the public route would (site chrome,
// JSON-LD, breadcrumbs), whatever its status. Never indexed (blog-admin layout sets noindex).
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { isBlogAuthed } from "@/src/lib/blog-guard";
import { pagePath } from "@/src/lib/page-blocks";
import { getPageById } from "@/src/lib/site-pages";
import { PageView } from "@/src/components/page-blocks/page-view";

export const dynamic = "force-dynamic";

export default async function PagePreviewRoute({ params }: { params: Promise<{ id: string }> }) {
  if (!(await isBlogAuthed())) redirect("/blog-admin/login");
  const { id } = await params;
  const page = await getPageById(id).catch((e) => {
    console.error("[PAGES_PREVIEW_ERR]", e);
    return null;
  });
  if (!page) notFound();

  return (
    <>
      <div className="sticky top-0 z-[100] flex flex-wrap items-center justify-between gap-2 bg-[#111d35] px-4 py-2 text-[12px] text-white">
        <span>
          Preview · <b>{page.status === "published" ? "Published" : "Draft (not public)"}</b> · {pagePath(page.kind, page.slug)}
        </span>
        <Link href={`/blog-admin/pages/editor?id=${page.id}`} className="rounded-md bg-white/15 px-3 py-1 font-medium hover:bg-white/25">
          ← Back to editor
        </Link>
      </div>
      <PageView page={page} />
    </>
  );
}
