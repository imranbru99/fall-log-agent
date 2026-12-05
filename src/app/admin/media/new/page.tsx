import { PageHeader } from "@/components/bits";
import { MediaForm } from "@/components/record-forms";
import { requirePermission } from "@/lib/auth";
import { saveMediaAction } from "@/server/content-actions";

export const metadata = { title: "New media note" };

export default async function NewMediaPage() {
  await requirePermission("media.manage");
  return (
    <>
      <PageHeader kicker="Catalog" title="New media note" lede="Describe a mark in words. The form has no file field." />
      <MediaForm action={saveMediaAction} />
    </>
  );
}
