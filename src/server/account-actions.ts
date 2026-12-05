"use server";

import { compare, hash } from "bcryptjs";
import { redirect } from "next/navigation";
import { audit } from "@/lib/audit";
import { requireUser, setSessionCookie } from "@/lib/auth";
import { field, firstIssue } from "@/lib/form";
import type { ActionState } from "@/lib/notices";
import { prisma } from "@/lib/prisma";
import { nameSchema, passwordSchema } from "@/lib/validators";

export async function saveProfileAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireUser();
  const nameResult = nameSchema.safeParse(field(formData, "name"));
  if (!nameResult.success) return { error: firstIssue(nameResult.error) };
  const title = field(formData, "title").trim().slice(0, 80);
  const phone = field(formData, "phone").trim().slice(0, 30);
  const household = field(formData, "household").trim().slice(0, 80);
  const passwordRaw = field(formData, "password");
  const current = field(formData, "current");
  let passwordHash: string | undefined;
  let nextVersion = user.sessionVersion;
  if (passwordRaw || current) {
    if (!current || !(await compare(current, user.passwordHash))) return { error: "Current password does not match." };
    const passwordResult = passwordSchema.safeParse(passwordRaw);
    if (!passwordResult.success) return { error: firstIssue(passwordResult.error) };
    if (field(formData, "confirm") !== passwordResult.data) return { error: "Those new passwords do not match." };
    passwordHash = await hash(passwordResult.data, 10);
    nextVersion = user.sessionVersion + 1;
  }
  await prisma.user.update({
    where: { id: user.id },
    data: {
      name: nameResult.data,
      title,
      phone,
      household,
      passwordHash,
      sessionVersion: passwordHash ? nextVersion : undefined,
    },
  });
  if (passwordHash) {
    await setSessionCookie({ sub: user.id, role: user.role.name, email: user.email, sv: nextVersion });
  }
  await audit({ actorId: user.id, action: "profile.update", entity: "User", entityId: user.id });
  redirect("/desk/profile?notice=profile-saved");
}

export async function saveHouseholdAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireUser();
  const household = field(formData, "household").trim().slice(0, 80);
  await prisma.user.update({ where: { id: user.id }, data: { household } });
  await audit({ actorId: user.id, action: "profile.household", entity: "User", entityId: user.id });
  redirect("/desk/settings?notice=household-saved");
}

export async function markNoticeReadAction(formData: FormData) {
  const user = await requireUser();
  const id = field(formData, "id");
  await prisma.notification.updateMany({ where: { id, userId: user.id }, data: { read: true } });
  redirect("/desk/notifications?notice=notice-read");
}

export async function markAllNoticesReadAction() {
  const user = await requireUser();
  await prisma.notification.updateMany({ where: { userId: user.id, read: false }, data: { read: true } });
  redirect("/desk/notifications?notice=notices-read");
}
