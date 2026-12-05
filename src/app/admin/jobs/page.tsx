import Link from "next/link";
import { Flash, PageHeader } from "@/components/bits";
import { requirePermission } from "@/lib/auth";
import { one } from "@/lib/form";
import { formatDateTime } from "@/lib/format";
import { flashMessage } from "@/lib/notices";
import { prisma } from "@/lib/prisma";
import { appSettings } from "@/lib/settings";
import { queueSweepAction, runJobsAction } from "@/server/admin-actions";

export const metadata = { title: "Jobs" };

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; processed?: string; failed?: string; deferred?: string }>;
}) {
  await requirePermission("jobs.manage");
  const sp = await searchParams;
  const flash = flashMessage(one(sp.notice));
  const settings = await appSettings();
  const jobs = await prisma.job.findMany({ orderBy: { createdAt: "desc" }, take: 80 });
  const counts = [sp.processed, sp.failed, sp.deferred].every((value) => value === undefined || /^\d+$/.test(value));
  return (
    <>
      <PageHeader
        kicker="Jobs"
        title="HOME_GAP"
        lede="Run pending jobs from this button or with npm run jobs. The same runner files every no, or files a clear line when every answer is yes."
      />
      {flash ? <Flash tone={flash.tone} text={flash.text} /> : null}
      {counts && sp.processed ? (
        <p className="note">
          Processed {sp.processed}. Failed {sp.failed ?? "0"}. Deferred {sp.deferred ?? "0"}.
        </p>
      ) : null}
      <article className="card">
        <p>
          gapEnabled is <strong>{settings.gapEnabled ? "on" : "off"}</strong>.
        </p>
        <div className="cluster">
          <form action={runJobsAction}>
            <button className="btn btn-moss" type="submit">
              Run pending jobs
            </button>
          </form>
          <form action={queueSweepAction}>
            <button className="btn btn-ghost" type="submit">
              Queue open lists
            </button>
          </form>
        </div>
      </article>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>Status</th>
              <th>Attempts</th>
              <th>Created</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <td>
                  <Link href={`/admin/jobs/${job.id}`}>{job.type}</Link>
                </td>
                <td>{job.status}</td>
                <td>{job.attempts}</td>
                <td>{formatDateTime(job.createdAt)}</td>
                <td>{job.result ?? job.lastError ?? ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
