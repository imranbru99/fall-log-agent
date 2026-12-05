import Link from "next/link";
import { money, readFeatures } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Pricing" };

export default async function PricingPage() {
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <article className="section">
      <div className="wrap stack">
        <header className="page-header">
          <p className="kicker">Pricing</p>
          <h1>A desk you ask for, not a cart you check out</h1>
          <p className="lede">Prices are listed so a household can plan. Step Check does not take a card and does not start a subscription from this page.</p>
        </header>
        <div className="grid-3">
          {plans.map((plan) => (
            <article className="plan" key={plan.id}>
              <p className="kicker">{plan.highlighted ? "Highlighted" : "Plan"}</p>
              <h2>{plan.name}</h2>
              <p className="numeral" style={{ fontSize: "3rem" }}>
                {money(plan.priceCents)}
              </p>
              <p className="fine">per {plan.interval}</p>
              <p>{plan.description}</p>
              <ul className="list">
                {readFeatures(plan.features).map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p>
          Write to the desk from the <Link href="/contact">contact page</Link> if you want the staff seats. Mention the household name and which plan you are asking about.
        </p>
      </div>
    </article>
  );
}
