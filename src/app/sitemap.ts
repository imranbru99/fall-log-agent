import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = [
    "",
    "/about",
    "/features",
    "/how-it-works",
    "/home-list",
    "/rooms",
    "/pricing",
    "/blog",
    "/faq",
    "/contact",
    "/login",
    "/register",
    "/privacy",
    "/terms",
    "/disclaimer",
    "/accessibility",
  ];
  const entries: MetadataRoute.Sitemap = paths.map((path) => ({ url: `${site.url}${path || "/"}` }));
  try {
    const posts = await prisma.blogPost.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } });
    for (const post of posts) {
      entries.push({ url: `${site.url}/blog/${post.slug}`, lastModified: post.updatedAt });
    }
  } catch {
    return entries;
  }
  return entries;
}
