import Link from "next/link";
import { Disclaimer } from "@/components/bits";
import { CLEAR_LINE, FIX_LINE } from "@/lib/constants";
import { money, readFeatures } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export default async function HomePage() {
  const [quotes, plans] = await Promise.all([
    prisma.testimonial.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" }, take: 3 }),
    prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" }, take: 3 }),
  ]);

  return (
    <>
      <section className="wrap hero">
        <div className="stack">
          <p className="kicker">Home list</p>
          <h1>Three checks after a fall. A room word. No score.</h1>
          <p className="lede">
            Step Check stores the date, the room, and three yes or no answers: rug secured, light working, and rail present.
            HOME_GAP names every no and files a plain sentence you can share with a clinician.
          </p>
          <div className="cluster">
            <Link className="btn btn-moss" href="/register">
              Start a household log
            </Link>
            <Link className="btn btn-ghost" href="/how-it-works">
              See how a list is filed
            </Link>
          </div>
        </div>
        <aside className="hero-panel">
          <p className="numeral moss">3</p>
          <p>Fixed home checks</p>
          <p className="fine">The numeral is the size of the list. It is not a fall-risk score.</p>
        </aside>
      </section>
      <section className="section">
        <div className="wrap grid-3">
          <article className="card">
            <p className="kicker">Rug</p>
            <h2>Rug secured</h2>
            <p>Yes means the rug lies flat and stays put. No means the job names rug.</p>
          </article>
          <article className="card">
            <p className="kicker">Light</p>
            <h2>Light working</h2>
            <p>Yes means the light in that room turns on. No means the job names light.</p>
          </article>
          <article className="card">
            <p className="kicker">Rail</p>
            <h2>Rail present</h2>
            <p>Yes means a rail is there to hold. No means the job names rail.</p>
          </article>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid-2">
          <article className="card">
            <p className="kicker">A hall list</p>
            <h2>rug, rail</h2>
            <p>
              When rug is no, light is yes, and rail is no, HOME_GAP names rug and rail. It files “{FIX_LINE}”
            </p>
          </article>
          <article className="card">
            <p className="kicker">An all-yes list</p>
            <h2>Clear</h2>
            <p>When every answer is yes, the job files “{CLEAR_LINE}” It does not clear a person. It clears this list.</p>
          </article>
        </div>
      </section>
      {quotes.length > 0 ? (
        <section className="section">
          <div className="wrap stack">
            <h2>From households using the list</h2>
            <div className="grid-3">
              {quotes.map((quote) => (
                <blockquote className="quote" key={quote.id}>
                  <p>“{quote.quote}”</p>
                  <p className="fine">
                    {quote.name}, {quote.role}, {quote.company}
                  </p>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      {plans.length > 0 ? (
        <section className="section">
          <div className="wrap stack">
            <div className="spread">
              <h2>Plans without a checkout</h2>
              <Link href="/pricing">Full pricing</Link>
            </div>
            <div className="grid-3">
              {plans.map((plan) => (
                <article className="plan" key={plan.id}>
                  <p className="kicker">{plan.highlighted ? "Usual desk" : "Plan"}</p>
                  <h3>{plan.name}</h3>
                  <p className="numeral" style={{ fontSize: "2.6rem" }}>
                    {money(plan.priceCents)}
                  </p>
                  <p className="fine">per {plan.interval}</p>
                  <ul className="list">
                    {readFeatures(plan.features).slice(0, 3).map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      <section className="section">
        <div className="wrap">
          <Disclaimer />
        </div>
      </section>
    </>
  );
}
