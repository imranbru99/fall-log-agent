import Link from "next/link";
import { Flash, PageHeader } from "@/components/bits";
import { requirePermission } from "@/lib/auth";
import { one } from "@/lib/form";
import { flashMessage } from "@/lib/notices";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Media" };

export default async function MediaPage({ searchParams }: { searchParams: Promise<{ notice?: string }> }) {
  await requirePermission("media.manage");
  const sp = await searchParams;
  const flash = flashMessage(one(sp.notice));
  const assets = await prisma.mediaAsset.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <>
      <PageHeader
        kicker="Catalog"
        title="Media notes"
        lede="Marks, numerals, and captions stored as text. There is no upload."
        action={
          <Link className="btn btn-moss" href="/admin/media/new">
            New media note
          </Link>
        }
      />
      {flash ? <Flash tone={flash.tone} text={flash.text} /> : null}
      <div className="stack">
        {assets.map((asset) => (
          <article className="card" key={asset.id}>
            <p className="kicker">{asset.kind}</p>
            <h2>
              <Link href={`/admin/media/${asset.id}`}>{asset.title}</Link>
            </h2>
            <p>{asset.caption}</p>
          </article>
        ))}
      </div>
    </>
  );
}
