import Link from "next/link";
import { Flash, PageHeader } from "@/components/bits";
import { requirePermission } from "@/lib/auth";
import { one } from "@/lib/form";
import { formatDate } from "@/lib/format";
import { flashMessage } from "@/lib/notices";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Blog" };

export default async function AdminBlogPage({ searchParams }: { searchParams: Promise<{ notice?: string }> }) {
  await requirePermission("blog.manage");
  const sp = await searchParams;
  const flash = flashMessage(one(sp.notice));
  const posts = await prisma.blogPost.findMany({ orderBy: { updatedAt: "desc" } });
  return (
    <>
      <PageHeader
        kicker="Notes"
        title="Blog"
        lede="Published notes appear on the public blog. Drafts stay here."
        action={
          <Link className="btn btn-moss" href="/admin/blog/new">
            New note
          </Link>
        }
      />
      {flash ? <Flash tone={flash.tone} text={flash.text} /> : null}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Slug</th>
              <th>Published</th>
              <th>Updated</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id}>
                <td>
                  <Link href={`/admin/blog/${post.id}`}>{post.title}</Link>
                </td>
                <td>{post.slug}</td>
                <td>{post.published ? "yes" : "no"}</td>
                <td>{formatDate(post.updatedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
