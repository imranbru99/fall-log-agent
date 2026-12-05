import { notFound } from "next/navigation";
import { DeleteForm, Flash, PageHeader } from "@/components/bits";
import { PostForm } from "@/components/record-forms";
import { requirePermission } from "@/lib/auth";
import { one } from "@/lib/form";
import { flashMessage } from "@/lib/notices";
import { prisma } from "@/lib/prisma";
import { deletePostAction, savePostAction } from "@/server/content-actions";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ notice?: string }> };

export const metadata = { title: "Edit note" };

export default async function EditPostPage({ params, searchParams }: Props) {
  await requirePermission("blog.manage");
  const { id } = await params;
  const sp = await searchParams;
  const flash = flashMessage(one(sp.notice));
  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) notFound();
  return (
    <>
      <PageHeader kicker="Notes" title={post.title} />
      {flash ? <Flash tone={flash.tone} text={flash.text} /> : null}
      <PostForm action={savePostAction} post={post} />
      <DeleteForm action={deletePostAction} id={post.id} label="Delete this note" />
    </>
  );
}
