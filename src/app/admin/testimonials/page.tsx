import Link from "next/link";
import { Flash, PageHeader } from "@/components/bits";
import { requirePermission } from "@/lib/auth";
import { one } from "@/lib/form";
import { flashMessage } from "@/lib/notices";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Testimonials" };

export default async function TestimonialsPage({ searchParams }: { searchParams: Promise<{ notice?: string }> }) {
  await requirePermission("content.manage");
  const sp = await searchParams;
  const flash = flashMessage(one(sp.notice));
  const quotes = await prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <>
      <PageHeader
        kicker="Public"
        title="Testimonials"
        lede="Quotes on the home page. Keep them about the list, not about a medical result."
        action={
          <Link className="btn btn-moss" href="/admin/testimonials/new">
            New testimonial
          </Link>
        }
      />
      {flash ? <Flash tone={flash.tone} text={flash.text} /> : null}
      <div className="stack">
        {quotes.map((quote) => (
          <article className="card" key={quote.id}>
            <p className="kicker">
              {quote.published ? "Published" : "Hidden"} · {quote.sortOrder}
            </p>
            <h2>
              <Link href={`/admin/testimonials/${quote.id}`}>{quote.name}</Link>
            </h2>
            <p>{quote.quote}</p>
          </article>
        ))}
      </div>
    </>
  );
}
