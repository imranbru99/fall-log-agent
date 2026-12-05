import { notFound } from "next/navigation";
import { DeleteForm, Flash, PageHeader } from "@/components/bits";
import { MediaForm } from "@/components/record-forms";
import { requirePermission } from "@/lib/auth";
import { one } from "@/lib/form";
import { flashMessage } from "@/lib/notices";
import { prisma } from "@/lib/prisma";
import { deleteMediaAction, saveMediaAction } from "@/server/content-actions";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ notice?: string }> };

export const metadata = { title: "Media note" };

export default async function MediaDetailPage({ params, searchParams }: Props) {
  await requirePermission("media.manage");
  const { id } = await params;
  const sp = await searchParams;
  const flash = flashMessage(one(sp.notice));
  const asset = await prisma.mediaAsset.findUnique({ where: { id } });
  if (!asset) notFound();
  return (
    <>
      <PageHeader kicker={asset.kind} title={asset.title} />
      {flash ? <Flash tone={flash.tone} text={flash.text} /> : null}
      <MediaForm action={saveMediaAction} asset={asset} />
      <DeleteForm action={deleteMediaAction} id={asset.id} label="Delete media note" />
    </>
  );
}
