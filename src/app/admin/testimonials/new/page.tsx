import { PageHeader } from "@/components/bits";
import { QuoteForm } from "@/components/record-forms";
import { requirePermission } from "@/lib/auth";
import { saveTestimonialAction } from "@/server/content-actions";

export const metadata = { title: "New testimonial" };

export default async function NewTestimonialPage() {
  await requirePermission("content.manage");
  return (
    <>
      <PageHeader kicker="Public" title="New testimonial" />
      <QuoteForm action={saveTestimonialAction} />
    </>
  );
}
