import { notFound } from "next/navigation";
import { DeleteForm, Flash, PageHeader } from "@/components/bits";
import { RoleForm } from "@/components/record-forms";
import { requireDesk } from "@/lib/auth";
import { PERMISSIONS, STAFF_DENIED } from "@/lib/constants";
import { one } from "@/lib/form";
import { canEditRoles } from "@/lib/permissions";
import { flashMessage } from "@/lib/notices";
import { prisma } from "@/lib/prisma";
import { deleteRoleAction, saveRoleAction } from "@/server/admin-actions";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ notice?: string; error?: string }> };

export const metadata = { title: "Role" };

export default async function RoleDetailPage({ params, searchParams }: Props) {
  const actor = await requireDesk();
  const { id } = await params;
  const sp = await searchParams;
  const flash = flashMessage(one(sp.notice), one(sp.error));
  const role = await prisma.role.findUnique({
    where: { id },
    include: { permissions: { include: { permission: true } } },
  });
  if (!role) notFound();
  const selected = role.permissions.map((row) => row.permission.key);
  const locked = role.name === "STAFF" ? [...STAFF_DENIED] : [];
  return (
    <>
      <PageHeader kicker="Role" title={role.name} lede={role.description} />
      {flash ? <Flash tone={flash.tone} text={flash.text} /> : null}
      {canEditRoles(actor) ? (
        <RoleForm
          action={saveRoleAction}
          role={{ id: role.id, name: role.name, description: role.description, system: role.system }}
          permissions={PERMISSIONS.map(([key, description]) => ({ key, description }))}
          selected={selected}
          locked={locked}
        />
      ) : (
        <ul className="list">
          {selected.map((key) => (
            <li key={key}>{key}</li>
          ))}
        </ul>
      )}
      {canEditRoles(actor) && !role.system ? <DeleteForm action={deleteRoleAction} id={role.id} label="Delete this role" /> : null}
      {!canEditRoles(actor) ? <p className="fine">Staff can read this role. The edit action is refused.</p> : null}
    </>
  );
}
