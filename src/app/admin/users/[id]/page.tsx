import { notFound } from "next/navigation";
import { DeleteForm, Flash, PageHeader } from "@/components/bits";
import { UserForm } from "@/components/record-forms";
import { requirePermission } from "@/lib/auth";
import { one } from "@/lib/form";
import { canDeleteUsers } from "@/lib/permissions";
import { flashMessage } from "@/lib/notices";
import { prisma } from "@/lib/prisma";
import { deleteUserAction, saveUserAction } from "@/server/admin-actions";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ notice?: string; error?: string }> };

export const metadata = { title: "User" };

export default async function UserDetailPage({ params, searchParams }: Props) {
  const actor = await requirePermission("users.read");
  const { id } = await params;
  const sp = await searchParams;
  const flash = flashMessage(one(sp.notice), one(sp.error));
  const user = await prisma.user.findUnique({ where: { id }, include: { role: true, _count: { select: { falls: true } } } });
  if (!user) notFound();
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  const staffBlocked = actor.role.name !== "ADMIN" && user.role.name === "ADMIN";
  const canWrite = actor.role.permissions.some((row) => row.permission.key === "users.write");
  return (
    <>
      <PageHeader kicker={user.role.name} title={user.name} lede={`${user.email} · ${user._count.falls} falls`} />
      {flash ? <Flash tone={flash.tone} text={flash.text} /> : null}
      {staffBlocked ? <p className="note">Staff cannot edit an administrator.</p> : null}
      {canWrite && !staffBlocked ? (
        <UserForm
          action={saveUserAction}
          roles={roles}
          lockAdmin={actor.role.name !== "ADMIN"}
          user={{
            id: user.id,
            name: user.name,
            email: user.email,
            title: user.title,
            phone: user.phone,
            household: user.household,
            active: user.active,
            roleId: user.roleId,
          }}
        />
      ) : null}
      {canDeleteUsers(actor) && actor.id !== user.id ? (
        <DeleteForm action={deleteUserAction} id={user.id} label="Delete this user" />
      ) : (
        <p className="fine">Staff cannot delete users. An administrator also cannot delete an account that still has falls.</p>
      )}
    </>
  );
}
