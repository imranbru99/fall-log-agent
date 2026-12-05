import { Disclaimer, PageHeader } from "@/components/bits";
import { FallForm } from "@/components/fall-form";
import { requireUser } from "@/lib/auth";
import { todayKey } from "@/lib/format";
import { canManageFalls } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";
import { saveFallAction } from "@/server/fall-actions";

export const metadata = { title: "Log a fall" };

export default async function NewFallPage() {
  const user = await requireUser();
  const people = canManageFalls(user)
    ? await prisma.user.findMany({ where: { active: true }, orderBy: { name: "asc" }, select: { id: true, name: true } })
    : undefined;
  return (
    <>
      <PageHeader kicker="New fall" title="Log a fall" lede="Date, one room word, and the three home answers. Saving queues HOME_GAP." />
      <FallForm
        action={saveFallAction}
        people={people}
        initial={{
          date: todayKey(),
          room: "",
          note: "",
          authorId: user.id,
          rugSecured: null,
          lightWorking: null,
          railPresent: null,
        }}
      />
      <Disclaimer />
    </>
  );
}
