"use server";

import { redirect } from "next/navigation";
import { audit } from "@/lib/audit";
import { requireUser } from "@/lib/auth";
import { JOB_HOME_GAP } from "@/lib/constants";
import { dbError } from "@/lib/db-error";
import { field, firstIssue } from "@/lib/form";
import { parseDay, todayKey } from "@/lib/format";
import { enqueueJob } from "@/lib/jobs";
import type { ActionState } from "@/lib/notices";
import { canEditFall, canManageFalls, hasPermission } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";
import { fallSchema } from "@/lib/validators";

function yn(value: string) {
  return value === "yes";
}

export async function saveFallAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const actor = await requireUser();
  if (!hasPermission(actor, "falls.write")) redirect("/forbidden");
  const parsed = fallSchema.safeParse({
    occurredOn: field(formData, "occurredOn"),
    room: field(formData, "room"),
    rugSecured: field(formData, "rugSecured"),
    lightWorking: field(formData, "lightWorking"),
    railPresent: field(formData, "railPresent"),
    note: field(formData, "note"),
  });
  if (!parsed.success) return { error: firstIssue(parsed.error) };
  const occurredOn = parseDay(parsed.data.occurredOn);
  if (!occurredOn) return { error: "Choose a real date." };
  if (parsed.data.occurredOn > todayKey()) return { error: "Use today or an earlier date." };

  const id = field(formData, "id");
  let authorId = actor.id;
  if (canManageFalls(actor)) {
    const requested = field(formData, "authorId");
    if (requested) {
      const person = await prisma.user.findUnique({ where: { id: requested } });
      if (!person) return { error: "Choose a person on the desk." };
      authorId = person.id;
    }
  }

  const answers = {
    rugSecured: yn(parsed.data.rugSecured),
    lightWorking: yn(parsed.data.lightWorking),
    railPresent: yn(parsed.data.railPresent),
  };
  let nextPath = "";
  try {
    if (id) {
      const existing = await prisma.fall.findUnique({ where: { id } });
      if (!existing) return { error: "That fall is no longer there." };
      if (!canEditFall(actor, existing.authorId)) redirect("/forbidden");
      if (!canManageFalls(actor)) authorId = existing.authorId;
      await prisma.fall.update({
        where: { id },
        data: {
          occurredOn,
          room: parsed.data.room,
          note: parsed.data.note,
          authorId,
          ...answers,
          gap: {
            upsert: {
              create: { filed: false, named: "", filing: "", filedAt: null },
              update: { filed: false, named: "", filing: "", filedAt: null },
            },
          },
        },
      });
      await enqueueJob(JOB_HOME_GAP, { fallId: id });
      await audit({
        actorId: actor.id,
        action: "fall.update",
        entity: "Fall",
        entityId: id,
        meta: { room: parsed.data.room },
      });
      nextPath = `/desk/falls/${id}?notice=fall-saved`;
    } else {
      const created = await prisma.fall.create({
        data: {
          occurredOn,
          room: parsed.data.room,
          note: parsed.data.note,
          authorId,
          ...answers,
          gap: { create: { filed: false } },
        },
      });
      await enqueueJob(JOB_HOME_GAP, { fallId: created.id });
      await audit({
        actorId: actor.id,
        action: "fall.create",
        entity: "Fall",
        entityId: created.id,
        meta: { room: parsed.data.room },
      });
      nextPath = `/desk/falls/${created.id}?notice=fall-saved`;
    }
  } catch (error) {
    return { error: dbError(error, "Could not save that fall.") };
  }
  redirect(nextPath);
}

export async function deleteFallAction(formData: FormData) {
  const actor = await requireUser();
  const id = field(formData, "id");
  const existing = await prisma.fall.findUnique({ where: { id } });
  if (!existing) redirect("/desk/falls?error=missing");
  if (!canEditFall(actor, existing.authorId)) redirect("/forbidden");
  await prisma.fall.delete({ where: { id } });
  await audit({ actorId: actor.id, action: "fall.delete", entity: "Fall", entityId: id, meta: { room: existing.room } });
  const back = field(formData, "returnTo") === "/admin/falls" ? "/admin/falls" : "/desk/falls";
  redirect(`${back}?notice=fall-deleted`);
}
