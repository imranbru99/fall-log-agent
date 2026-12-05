import Link from "next/link";
import { Flash, PageHeader } from "@/components/bits";
import { requirePermission } from "@/lib/auth";
import { one } from "@/lib/form";
import { money } from "@/lib/format";
import { flashMessage } from "@/lib/notices";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Pricing admin" };

export default async function AdminPricingPage({ searchParams }: { searchParams: Promise<{ notice?: string }> }) {
  await requirePermission("content.manage");
  const sp = await searchParams;
  const flash = flashMessage(one(sp.notice));
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <>
      <PageHeader
        kicker="Public"
        title="Pricing"
        lede="These plans are descriptions. The public page has no checkout."
        action={
          <Link className="btn btn-moss" href="/admin/pricing/new">
            New plan
          </Link>
        }
      />
      {flash ? <Flash tone={flash.tone} text={flash.text} /> : null}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Interval</th>
              <th>Highlighted</th>
            </tr>
          </thead>
          <tbody>
            {plans.map((plan) => (
              <tr key={plan.id}>
                <td>
                  <Link href={`/admin/pricing/${plan.id}`}>{plan.name}</Link>
                </td>
                <td>{money(plan.priceCents)}</td>
                <td>{plan.interval}</td>
                <td>{plan.highlighted ? "yes" : "no"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
