import { notFound } from "next/navigation";
import { PageHeader } from "@/components/bits";
import { requirePermission } from "@/lib/auth";
import { formatDateTime } from "@/lib/format";
import { prisma } from "@/lib/prisma";

type Props = { params: Promise<{ id: string }> };

export const metadata = { title: "Job" };

export default async function JobDetailPage({ params }: Props) {
  await requirePermission("jobs.manage");
  const { id } = await params;
  const job = await prisma.job.findUnique({ where: { id } });
  if (!job) notFound();
  return (
    <>
      <PageHeader kicker={job.status} title={job.type} lede="Payload, result, and the last error if the runner stopped." />
      <dl className="card">
        <div>
          <dt>Created</dt>
          <dd>{formatDateTime(job.createdAt)}</dd>
        </div>
        <div>
          <dt>Attempts</dt>
          <dd>{job.attempts}</dd>
        </div>
        <div>
          <dt>Payload</dt>
          <dd>{job.payload}</dd>
        </div>
        <div>
          <dt>Result</dt>
          <dd>{job.result ?? "None yet"}</dd>
        </div>
        <div>
          <dt>Last error</dt>
          <dd>{job.lastError ?? "None"}</dd>
        </div>
      </dl>
    </>
  );
}
