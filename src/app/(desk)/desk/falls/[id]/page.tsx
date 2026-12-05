import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckList, DeleteForm, Disclaimer, Flash, GapWords, PageHeader } from "@/components/bits";
import { requireUser } from "@/lib/auth";
import { one } from "@/lib/form";
import { formatDate, roomLabel } from "@/lib/format";
import { flashMessage } from "@/lib/notices";
import { canEditFall } from "@/lib/permissions";
import { latestGapJob, visibleFall } from "@/lib/records";
import { deleteFallAction } from "@/server/fall-actions";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ notice?: string; error?: string }> };

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  return { title: `Fall ${id.slice(0, 4)}` };
}

export default async function FallDetailPage({ params, searchParams }: Props) {
  const user = await requireUser();
  const { id } = await params;
  const sp = await searchParams;
  const fall = await visibleFall(user, id);
  if (!fall) notFound();
  const flash = flashMessage(one(sp.notice), one(sp.error));
  const job = await latestGapJob(fall.id);
  const editable = canEditFall(user, fall.authorId);
  return (
    <>
      <PageHeader
        kicker={formatDate(fall.occurredOn)}
        title={roomLabel(fall.room)}
        lede={`${fall.author.name} logged this fall. The room word is a label. The filing comes from the three answers.`}
        action={
          editable ? (
            <Link className="btn" href={`/desk/falls/${fall.id}/edit`}>
              Edit
            </Link>
          ) : null
        }
      />
      {flash ? <Flash tone={flash.tone} text={flash.text} /> : null}
      <CheckList answers={fall} />
      <article className="card">
        <p className="kicker">HOME_GAP</p>
        <GapWords named={fall.gap?.named ?? ""} filing={fall.gap?.filing ?? ""} filed={Boolean(fall.gap?.filed)} />
        {job?.lastError && !fall.gap?.filed ? <p className="fine">{job.lastError}</p> : null}
        {fall.gap ? (
          <Link href={`/desk/gaps/${fall.gap.id}`}>Open the gap</Link>
        ) : null}
      </article>
      {fall.note ? (
        <article className="card">
          <p className="kicker">Note</p>
          <p>{fall.note}</p>
          <p className="fine">The job does not read this note.</p>
        </article>
      ) : null}
      <div className="cluster">
        <Link href={`/desk/checklists/${fall.id}`}>Checklist</Link>
        {editable ? <DeleteForm action={deleteFallAction} id={fall.id} label="Delete this fall" returnTo="/desk/falls" /> : null}
      </div>
      <Disclaimer compact />
    </>
  );
}
