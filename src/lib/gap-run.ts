import { prisma } from "@/lib/prisma";
import { filingSentence, jobResultText, namedNos } from "@/lib/gap";

export async function fileHomeGap(fallId: string) {
  const fall = await prisma.fall.findUnique({ where: { id: fallId } });
  if (!fall) throw new Error("That fall is no longer on the desk.");
  const names = namedNos(fall);
  const named = names.join(", ");
  const filing = filingSentence(names);
  const gap = await prisma.gap.upsert({
    where: { fallId },
    create: { fallId, named, filing, filed: true, filedAt: new Date() },
    update: { named, filing, filed: true, filedAt: new Date() },
  });
  await prisma.notification.create({
    data: {
      userId: fall.authorId,
      title: names.length ? "Home list names a no" : "No gap on this list",
      body: jobResultText(names),
      href: `/desk/gaps/${gap.id}`,
    },
  });
  return jobResultText(names);
}
