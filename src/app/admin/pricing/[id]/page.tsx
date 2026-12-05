import { notFound } from "next/navigation";
import { DeleteForm, Flash, PageHeader } from "@/components/bits";
import { PlanForm } from "@/components/record-forms";
import { requirePermission } from "@/lib/auth";
import { one } from "@/lib/form";
import { readFeatures } from "@/lib/format";
import { flashMessage } from "@/lib/notices";
import { prisma } from "@/lib/prisma";
import { deletePlanAction, savePlanAction } from "@/server/content-actions";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ notice?: string }> };

export const metadata = { title: "Plan" };

export default async function PlanDetailPage({ params, searchParams }: Props) {
  await requirePermission("content.manage");
  const { id } = await params;
  const sp = await searchParams;
  const flash = flashMessage(one(sp.notice));
  const plan = await prisma.pricingPlan.findUnique({ where: { id } });
  if (!plan) notFound();
  return (
    <>
      <PageHeader kicker="Plan" title={plan.name} />
      {flash ? <Flash tone={flash.tone} text={flash.text} /> : null}
      <PlanForm action={savePlanAction} plan={plan} features={readFeatures(plan.features).join("\n")} />
      <DeleteForm action={deletePlanAction} id={plan.id} label="Delete plan" />
    </>
  );
}
