import { notFound } from "next/navigation";
import { DeleteForm, Flash, PageHeader } from "@/components/bits";
import { QuoteForm } from "@/components/record-forms";
import { requirePermission } from "@/lib/auth";
import { one } from "@/lib/form";
import { flashMessage } from "@/lib/notices";
import { prisma } from "@/lib/prisma";
import { deleteTestimonialAction, saveTestimonialAction } from "@/server/content-actions";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ notice?: string }> };

export const metadata = { title: "Testimonial" };

export default async function TestimonialDetailPage({ params, searchParams }: Props) {
  await requirePermission("content.manage");
  const { id } = await params;
  const sp = await searchParams;
  const flash = flashMessage(one(sp.notice));
  const quote = await prisma.testimonial.findUnique({ where: { id } });
  if (!quote) notFound();
  return (
    <>
      <PageHeader kicker="Testimonial" title={quote.name} />
      {flash ? <Flash tone={flash.tone} text={flash.text} /> : null}
      <QuoteForm action={saveTestimonialAction} quote={quote} />
      <DeleteForm action={deleteTestimonialAction} id={quote.id} label="Delete testimonial" />
    </>
  );
}
