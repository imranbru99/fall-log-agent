import { PageHeader } from "@/components/bits";
import { PlanForm } from "@/components/record-forms";
import { requirePermission } from "@/lib/auth";
import { savePlanAction } from "@/server/content-actions";

export const metadata = { title: "New plan" };

export default async function NewPlanPage() {
  await requirePermission("content.manage");
  return (
    <>
      <PageHeader kicker="Pricing" title="New plan" />
      <PlanForm action={savePlanAction} features="" />
    </>
  );
}
