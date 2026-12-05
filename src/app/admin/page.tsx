import Link from "next/link";
import { Disclaimer, PageHeader, Stat } from "@/components/bits";
import { requireDesk } from "@/lib/auth";
import { hasPermission } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";
import { appSettings } from "@/lib/settings";
import { queueSweepAction, runJobsAction } from "@/server/admin-actions";

export const metadata = { title: "Metrics" };

export default async function AdminHomePage() {
  const settings = await appSettings();
  const [falls, named, clear, people, pending, openMessages] = await Promise.all([
    prisma.fall.count(),
    prisma.gap.count({ where: { filed: true, NOT: { named: "" } } }),
    prisma.gap.count({ where: { filed: true, named: "" } }),
    prisma.user.count(),
    prisma.job.count({ where: { status: "pending" } }),
    prisma.contactMessage.count({ where: { status: "open" } }),
  ]);
  const actor = await requireDesk();
  const canJobs = hasPermission(actor, "jobs.manage");
  return (
    <>
      <PageHeader
        kicker="Metrics"
        title="Desk counts"
        lede="These numerals count records on Step Check. They are not a clinical fall-risk score and they do not diagnose."
      />
      <div className="grid-3">
        <Stat value={falls} label="Falls" />
        <Stat value={named} label="Lists naming a no" moss />
        <Stat value={clear} label="Lists with no gap" />
        <Stat value={people} label="People" />
        <Stat value={pending} label="Pending jobs" />
        <Stat value={openMessages} label="Open messages" />
      </div>
      <article className="card">
        <p className="kicker">gapEnabled</p>
        <p className="numeral moss" style={{ fontSize: "3.2rem" }}>
          {settings.gapEnabled ? "On" : "Off"}
        </p>
        <p>{settings.gapEnabled ? "HOME_GAP will file pending lists." : "HOME_GAP is waiting because gapEnabled is off."}</p>
        {canJobs ? (
          <div className="cluster">
            <form action={runJobsAction}>
              <button className="btn btn-moss" type="submit">
                Run pending jobs
              </button>
            </form>
            <form action={queueSweepAction}>
              <button className="btn btn-ghost" type="submit">
                Queue a sweep
              </button>
            </form>
            <Link href="/admin/jobs">Job queue</Link>
          </div>
        ) : null}
      </article>
      <p>
        <Link href="/api/falls/export">Download the CSV</Link>
      </p>
      <Disclaimer compact />
    </>
  );
}
