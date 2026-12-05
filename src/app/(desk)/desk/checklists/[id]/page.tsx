import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckList, Disclaimer, PageHeader } from "@/components/bits";
import { requireUser } from "@/lib/auth";
import { formatDate, roomLabel } from "@/lib/format";
import { visibleFall } from "@/lib/records";

type Props = { params: Promise<{ id: string }> };

export const metadata = { title: "Checklist" };

export default async function ChecklistDetailPage({ params }: Props) {
  const user = await requireUser();
  const { id } = await params;
  const fall = await visibleFall(user, id);
  if (!fall) notFound();
  return (
    <>
      <PageHeader
        kicker="Checklist"
        title={`${roomLabel(fall.room)} · ${formatDate(fall.occurredOn)}`}
        lede="Yes stays unnamed. No is the word HOME_GAP will list."
      />
      <CheckList answers={fall} />
      <div className="cluster">
        <Link href={`/desk/falls/${fall.id}`}>Fall record</Link>
        {fall.gap ? <Link href={`/desk/gaps/${fall.gap.id}`}>Gap filing</Link> : null}
      </div>
      <Disclaimer compact />
    </>
  );
}
