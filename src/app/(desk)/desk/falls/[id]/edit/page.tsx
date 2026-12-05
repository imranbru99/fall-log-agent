import { notFound, redirect } from "next/navigation";
import { PageHeader } from "@/components/bits";
import { FallForm } from "@/components/fall-form";
import { requireUser } from "@/lib/auth";
import { dayKey, roomLabel } from "@/lib/format";
import { canEditFall, canManageFalls } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";
import { visibleFall } from "@/lib/records";
import { saveFallAction } from "@/server/fall-actions";

type Props = { params: Promise<{ id: string }> };

export const metadata = { title: "Edit fall" };

export default async function EditFallPage({ params }: Props) {
  const user = await requireUser();
  const { id } = await params;
  const fall = await visibleFall(user, id);
  if (!fall) notFound();
  if (!canEditFall(user, fall.authorId)) redirect(`/desk/falls/${fall.id}`);
  const people = canManageFalls(user)
    ? await prisma.user.findMany({ where: { active: true }, orderBy: { name: "asc" }, select: { id: true, name: true } })
    : undefined;
  return (
    <>
      <PageHeader
        kicker="Edit"
        title={roomLabel(fall.room)}
        lede="Saving again clears the old filing and queues a new HOME_GAP job from the answers you submit."
      />
      <FallForm
        action={saveFallAction}
        people={people}
        initial={{
          id: fall.id,
          date: dayKey(fall.occurredOn),
          room: fall.room,
          note: fall.note,
          authorId: fall.authorId,
          rugSecured: fall.rugSecured,
          lightWorking: fall.lightWorking,
          railPresent: fall.railPresent,
        }}
      />
    </>
  );
}
