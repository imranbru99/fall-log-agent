import type { Job } from "@prisma/client";
import { JOB_HOME_GAP } from "@/lib/constants";
import { fileHomeGap } from "@/lib/gap-run";
import { prisma } from "@/lib/prisma";
import { readSettings } from "@/lib/settings";

export async function enqueueJob(type: string, payload: unknown, runAt = new Date()) {
  return prisma.job.create({
    data: {
      type,
      payload: JSON.stringify(payload ?? {}),
      status: "pending",
      runAt,
    },
  });
}

async function recoverStalled() {
  const cutoff = new Date(Date.now() - 10 * 60 * 1000);
  await prisma.job.updateMany({
    where: { status: "running", startedAt: { lt: cutoff } },
    data: { status: "pending", lastError: "Recovered after a stalled run." },
  });
}

async function runHomeGap(job: Job) {
  let payload: { fallId?: string } = {};
  try {
    payload = JSON.parse(job.payload || "{}") as { fallId?: string };
  } catch {
    throw new Error("Job payload was not valid JSON.");
  }
  if (payload.fallId) return fileHomeGap(payload.fallId);
  const open = await prisma.gap.findMany({
    where: { filed: false },
    select: { fallId: true },
    orderBy: { createdAt: "asc" },
  });
  if (open.length === 0) return "No open lists.";
  const parts: string[] = [];
  for (const row of open) parts.push(await fileHomeGap(row.fallId));
  return parts.join(" | ").slice(0, 1000);
}

async function handleJob(job: Job) {
  if (job.type === JOB_HOME_GAP) return runHomeGap(job);
  throw new Error(`Unknown job type ${job.type}.`);
}

export async function processPendingJobs() {
  await recoverStalled();
  const settings = await readSettings();
  if (!settings.gapEnabled) {
    const waiting = await prisma.job.count({ where: { status: "pending", type: JOB_HOME_GAP } });
    await prisma.job.updateMany({
      where: { status: "pending", type: JOB_HOME_GAP },
      data: { lastError: "Waiting. gapEnabled is off." },
    });
    return { processed: 0, failed: 0, filed: 0, deferred: waiting, seen: waiting };
  }

  const jobs = await prisma.job.findMany({
    where: { status: "pending", runAt: { lte: new Date() } },
    orderBy: { createdAt: "asc" },
    take: 50,
  });
  let processed = 0;
  let failed = 0;
  let filed = 0;
  for (const job of jobs) {
    const claimed = await prisma.job.updateMany({
      where: { id: job.id, status: "pending" },
      data: { status: "running", startedAt: new Date(), attempts: { increment: 1 } },
    });
    if (claimed.count === 0) continue;
    try {
      const summary = await handleJob(job);
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "completed", finishedAt: new Date(), lastError: null, result: summary },
      });
      processed += 1;
      if (job.type === JOB_HOME_GAP) filed += 1;
    } catch (error) {
      const current = await prisma.job.findUnique({ where: { id: job.id } });
      const attempts = current?.attempts ?? 1;
      const giveUp = attempts >= 3;
      const message = error instanceof Error ? error.message : "Job failed.";
      await prisma.job.update({
        where: { id: job.id },
        data: {
          status: giveUp ? "failed" : "pending",
          lastError: message.slice(0, 500),
          finishedAt: giveUp ? new Date() : null,
          result: null,
        },
      });
      failed += 1;
    }
  }
  return { processed, failed, filed, deferred: 0, seen: jobs.length };
}
