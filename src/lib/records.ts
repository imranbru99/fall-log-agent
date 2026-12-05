import type { AuthUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const fallInclude = {
  gap: true,
  author: { select: { id: true, name: true, email: true, household: true } },
} as const;

export function fallScope(user: AuthUser) {
  return user.role.name === "USER" ? { authorId: user.id } : {};
}

export async function visibleFalls(user: AuthUser) {
  return prisma.fall.findMany({
    where: fallScope(user),
    include: fallInclude,
    orderBy: [{ occurredOn: "desc" }, { createdAt: "desc" }],
  });
}

export async function visibleFall(user: AuthUser, id: string) {
  const fall = await prisma.fall.findFirst({
    where: { id, ...fallScope(user) },
    include: fallInclude,
  });
  return fall;
}

export async function latestGapJob(fallId: string) {
  return prisma.job.findFirst({
    where: { type: "HOME_GAP", payload: { contains: fallId } },
    orderBy: { createdAt: "desc" },
  });
}

export type FallRow = Awaited<ReturnType<typeof visibleFalls>>[number];
