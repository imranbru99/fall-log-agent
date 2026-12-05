import Link from "next/link";
import { notFound } from "next/navigation";
import { Disclaimer, GapWords, PageHeader } from "@/components/bits";
import { requireUser } from "@/lib/auth";
import { formatDateTime, roomLabel } from "@/lib/format";
import { prisma } from "@/lib/prisma";

type Props = { params: Promise<{ id: string }> };

export const metadata = { title: "Gap" };

export default async function GapDetailPage({ params }: Props) {
  const user = await requireUser();
  const { id } = await params;
  const gap = await prisma.gap.findUnique({
    where: { id },
    include: { fall: { include: { author: true } } },
  });
  if (!gap) notFound();
  if (user.role.name === "USER" && gap.fall.authorId !== user.id) notFound();
  return (
    <>
      <PageHeader
        kicker={roomLabel(gap.fall.room)}
        title={gap.filed ? (gap.named || "No gap on this list") : "Waiting"}
        lede="Print this page or download the CSV and share it with a clinician. The words below are the filing, not a diagnosis."
      />
      <GapWords named={gap.named} filing={gap.filing} filed={gap.filed} />
      <p className="fine">{gap.filedAt ? `Filed ${formatDateTime(gap.filedAt)}.` : "Not filed yet."} Logged by {gap.fall.author.name}.</p>
      <div className="cluster">
        <Link href={`/desk/falls/${gap.fallId}`}>Fall</Link>
        <Link href={`/desk/checklists/${gap.fallId}`}>Checklist</Link>
      </div>
      <Disclaimer />
    </>
  );
}
