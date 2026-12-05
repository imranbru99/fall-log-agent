import { PageHeader } from "@/components/bits";
import { UserForm } from "@/components/record-forms";
import { requirePermission } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { saveUserAction } from "@/server/admin-actions";

export const metadata = { title: "New user" };

export default async function NewUserPage() {
  const actor = await requirePermission("users.write");
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  return (
    <>
      <PageHeader kicker="Accounts" title="New user" lede="Choose a role. Staff cannot assign the administrator role." />
      <UserForm action={saveUserAction} roles={roles} lockAdmin={actor.role.name !== "ADMIN"} />
    </>
  );
}
