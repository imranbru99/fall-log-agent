"use server";

import { hash } from "bcryptjs";
import { redirect } from "next/navigation";
import { audit } from "@/lib/audit";
import { requirePermission, requireRoleEditor, requireUserDeleter } from "@/lib/auth";
import { JOB_HOME_GAP, PERMISSIONS, STAFF_DENIED } from "@/lib/constants";
import { dbError } from "@/lib/db-error";
import { checked, field, firstIssue } from "@/lib/form";
import { enqueueJob, processPendingJobs } from "@/lib/jobs";
import type { ActionState } from "@/lib/notices";
import { prisma } from "@/lib/prisma";
import { saveSetting } from "@/lib/settings";
import { emailSchema, nameSchema, passwordSchema, roleNameSchema } from "@/lib/validators";

async function activeAdminCount(exceptId?: string) {
  return prisma.user.count({
    where: {
      active: true,
      role: { name: "ADMIN" },
      ...(exceptId ? { id: { not: exceptId } } : {}),
    },
  });
}

export async function saveUserAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const actor = await requirePermission("users.write");
  const id = field(formData, "id");
  const nameResult = nameSchema.safeParse(field(formData, "name"));
  if (!nameResult.success) return { error: firstIssue(nameResult.error) };
  const emailResult = emailSchema.safeParse(field(formData, "email"));
  if (!emailResult.success) return { error: firstIssue(emailResult.error) };
  const role = await prisma.role.findUnique({ where: { id: field(formData, "roleId") } });
  if (!role) return { error: "Choose a role." };
  if (actor.role.name !== "ADMIN" && role.name === "ADMIN") {
    return { error: "Only an administrator can assign the admin role." };
  }
  const title = field(formData, "title").trim().slice(0, 80);
  const phone = field(formData, "phone").trim().slice(0, 30);
  const household = field(formData, "household").trim().slice(0, 80);
  const active = checked(formData, "active");
  const passwordRaw = field(formData, "password");
  let nextPath = "";
  try {
    if (id) {
      const existing = await prisma.user.findUnique({ where: { id }, include: { role: true } });
      if (!existing) return { error: "That account is no longer there." };
      if (actor.role.name !== "ADMIN" && existing.role.name === "ADMIN") {
        return { error: "Staff cannot edit an administrator." };
      }
      const leavingAdmin = existing.role.name === "ADMIN" && (role.name !== "ADMIN" || !active);
      if (leavingAdmin && (await activeAdminCount(existing.id)) < 1) {
        return { error: "Keep at least one active administrator." };
      }
      const roleChanged = existing.roleId !== role.id;
      let passwordHash: string | undefined;
      if (passwordRaw) {
        const passwordResult = passwordSchema.safeParse(passwordRaw);
        if (!passwordResult.success) return { error: firstIssue(passwordResult.error) };
        passwordHash = await hash(passwordResult.data, 10);
      }
      await prisma.user.update({
        where: { id },
        data: {
          name: nameResult.data,
          email: emailResult.data,
          title,
          phone,
          household,
          active,
          roleId: role.id,
          passwordHash,
          sessionVersion: roleChanged || !active || passwordHash ? { increment: 1 } : undefined,
        },
      });
      await audit({
        actorId: actor.id,
        action: "user.update",
        entity: "User",
        entityId: id,
        meta: { role: role.name, active },
      });
      nextPath = `/admin/users/${id}?notice=user-saved`;
    } else {
      const passwordResult = passwordSchema.safeParse(passwordRaw);
      if (!passwordResult.success) return { error: firstIssue(passwordResult.error) };
      const created = await prisma.user.create({
        data: {
          name: nameResult.data,
          email: emailResult.data,
          title,
          phone,
          household,
          active,
          roleId: role.id,
          passwordHash: await hash(passwordResult.data, 10),
        },
      });
      await audit({ actorId: actor.id, action: "user.create", entity: "User", entityId: created.id });
      nextPath = `/admin/users/${created.id}?notice=user-saved`;
    }
  } catch (error) {
    return { error: dbError(error, "Could not save that account.") };
  }
  redirect(nextPath);
}

export async function deleteUserAction(formData: FormData) {
  const actor = await requireUserDeleter();
  if (actor.role.name === "STAFF") redirect("/forbidden?error=staff-blocked");
  const id = field(formData, "id");
  if (id === actor.id) redirect(`/admin/users/${id}?error=own-account`);
  const existing = await prisma.user.findUnique({ where: { id }, include: { role: true } });
  if (!existing) redirect("/admin/users?error=missing");
  if (existing.role.name === "ADMIN" && existing.active && (await activeAdminCount(existing.id)) < 1) {
    redirect(`/admin/users/${id}?error=last-admin`);
  }
  const falls = await prisma.fall.count({ where: { authorId: id } });
  if (falls > 0) redirect(`/admin/users/${id}?error=has-falls`);
  try {
    await prisma.user.delete({ where: { id } });
  } catch {
    redirect(`/admin/users/${id}?error=has-falls`);
  }
  await audit({ actorId: actor.id, action: "user.delete", entity: "User", entityId: id, meta: { email: existing.email } });
  redirect("/admin/users?notice=user-deleted");
}

export async function saveRoleAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const actor = await requireRoleEditor();
  if (actor.role.name === "STAFF") return { error: "Staff cannot edit roles." };
  const id = field(formData, "id");
  const description = field(formData, "description").trim().slice(0, 240);
  if (description.length < 8) return { error: "Add a short description." };
  const selected = new Set(formData.getAll("permission").filter((value): value is string => typeof value === "string"));
  const known = new Set<string>(PERMISSIONS.map(([key]) => key));
  let keys = [...selected].filter((key) => known.has(key));
  let nextPath = "";
  try {
    if (id) {
      const role = await prisma.role.findUnique({ where: { id } });
      if (!role) return { error: "That role is no longer there." };
      if (role.name === "ADMIN") keys = [...new Set([...keys, "users.delete", "roles.manage"])];
      if (role.name === "STAFF") keys = keys.filter((key) => !STAFF_DENIED.has(key as (typeof PERMISSIONS)[number][0]));
      const permissions = await prisma.permission.findMany({ where: { key: { in: keys } } });
      await prisma.rolePermission.deleteMany({ where: { roleId: id } });
      await prisma.rolePermission.createMany({
        data: permissions.map((permission) => ({ roleId: id, permissionId: permission.id })),
      });
      await prisma.role.update({ where: { id }, data: { description } });
      await audit({ actorId: actor.id, action: "role.update", entity: "Role", entityId: id, meta: { keys } });
      nextPath = `/admin/roles/${id}?notice=role-saved`;
    } else {
      const nameResult = roleNameSchema.safeParse(field(formData, "name"));
      if (!nameResult.success) return { error: firstIssue(nameResult.error) };
      const permissions = await prisma.permission.findMany({ where: { key: { in: keys } } });
      const role = await prisma.role.create({
        data: {
          name: nameResult.data,
          description,
          permissions: { create: permissions.map((permission) => ({ permissionId: permission.id })) },
        },
      });
      await audit({ actorId: actor.id, action: "role.create", entity: "Role", entityId: role.id });
      nextPath = `/admin/roles/${role.id}?notice=role-saved`;
    }
  } catch (error) {
    return { error: dbError(error, "Could not save that role.") };
  }
  redirect(nextPath);
}

export async function deleteRoleAction(formData: FormData) {
  const actor = await requireRoleEditor();
  if (actor.role.name === "STAFF") redirect("/forbidden?error=staff-blocked");
  const id = field(formData, "id");
  const role = await prisma.role.findUnique({ where: { id }, include: { _count: { select: { users: true } } } });
  if (!role) redirect("/admin/roles?error=missing");
  if (role.system) redirect(`/admin/roles/${id}?error=system-role`);
  if (role._count.users > 0) redirect(`/admin/roles/${id}?error=role-in-use`);
  await prisma.role.delete({ where: { id } });
  await audit({ actorId: actor.id, action: "role.delete", entity: "Role", entityId: id, meta: { name: role.name } });
  redirect("/admin/roles?notice=role-deleted");
}

export async function saveSettingsAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const actor = await requirePermission("settings.manage");
  const productName = field(formData, "productName").trim().slice(0, 80) || "Step Check";
  const supportEmail = emailSchema.safeParse(field(formData, "supportEmail"));
  if (!supportEmail.success) return { error: firstIssue(supportEmail.error) };
  const gapEnabled = checked(formData, "gapEnabled") ? "true" : "false";
  await saveSetting("productName", productName);
  await saveSetting("supportEmail", supportEmail.data);
  await saveSetting("gapEnabled", gapEnabled);
  await audit({
    actorId: actor.id,
    action: "settings.update",
    entity: "Setting",
    meta: { gapEnabled, productName },
  });
  redirect("/admin/settings?notice=settings-saved");
}

export async function runJobsAction() {
  const actor = await requirePermission("jobs.manage");
  const result = await processPendingJobs();
  await audit({ actorId: actor.id, action: "jobs.run", entity: "Job", meta: result });
  const params = new URLSearchParams({
    notice: "jobs-ran",
    processed: String(result.processed),
    failed: String(result.failed),
    deferred: String(result.deferred),
  });
  redirect(`/admin/jobs?${params.toString()}`);
}

export async function queueSweepAction() {
  const actor = await requirePermission("jobs.manage");
  await enqueueJob(JOB_HOME_GAP, {});
  await audit({ actorId: actor.id, action: "jobs.queue", entity: "Job", meta: { type: JOB_HOME_GAP } });
  redirect("/admin/jobs?notice=sweep-queued");
}
