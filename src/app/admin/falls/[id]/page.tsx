import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckList, DeleteForm, Disclaimer, GapWords, PageHeader } from "@/components/bits";
import { requirePermission } from "@/lib/auth";
import { formatDate, roomLabel } from "@/lib/format";
import { canEditFall } from "@/lib/permissions";
import { visibleFall } from "@/lib/records";
import { deleteFallAction } from "@/server/fall-actions";

type Props = { params: Promise<{ id: string }> };

export const metadata = { title: "Fall" };

export default async function AdminFallPage({ params }: Props) {
  const user = await requirePermission("falls.read");
  const { id } = await params;
  const fall = await visibleFall(user, id);
  if (!fall) notFound();
  return (
    <>
      <PageHeader kicker={formatDate(fall.occurredOn)} title={roomLabel(fall.room)} lede={`Logged by ${fall.author.name}.`} />
      <CheckList answers={fall} />
      <GapWords named={fall.gap?.named ?? ""} filing={fall.gap?.filing ?? ""} filed={Boolean(fall.gap?.filed)} />
      <div className="cluster">
        {canEditFall(user, fall.authorId) ? <Link className="btn" href={`/desk/falls/${fall.id}/edit`}>Edit on the desk</Link> : null}
        {fall.gap ? <Link href={`/admin/gaps`}>All gaps</Link> : null}
        {canEditFall(user, fall.authorId) ? (
          <DeleteForm action={deleteFallAction} id={fall.id} label="Delete this fall" returnTo="/admin/falls" />
        ) : null}
      </div>
      <Disclaimer compact />
    </>
  );
}
