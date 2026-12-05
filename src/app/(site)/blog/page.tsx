import Link from "next/link";
import { formatDate } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Blog" };

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({ where: { published: true }, orderBy: { publishedAt: "desc" } });
  return (
    <article className="section">
      <div className="wrap stack">
        <header className="page-header">
          <p className="kicker">Notes</p>
          <h1>How the home list is filed</h1>
          <p className="lede">Short notes about room words, the three answers, and the gapEnabled flag.</p>
        </header>
        <div className="stack">
          {posts.map((post) => (
            <article className="card" key={post.id}>
              <p className="kicker">{post.publishedAt ? formatDate(post.publishedAt) : "Draft"}</p>
              <h2>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p>{post.excerpt}</p>
              <p className="fine">{post.authorName}</p>
            </article>
          ))}
        </div>
      </div>
    </article>
  );
}
