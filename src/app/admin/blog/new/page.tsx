import { PageHeader } from "@/components/bits";
import { PostForm } from "@/components/record-forms";
import { requirePermission } from "@/lib/auth";
import { savePostAction } from "@/server/content-actions";

export const metadata = { title: "New note" };

export default async function NewPostPage() {
  await requirePermission("blog.manage");
  return (
    <>
      <PageHeader kicker="Notes" title="New note" lede="Write about the home list in plain language. Do not invent a score." />
      <PostForm action={savePostAction} />
    </>
  );
}
