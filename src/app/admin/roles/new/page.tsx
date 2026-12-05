import { redirect } from "next/navigation";
import { PageHeader } from "@/components/bits";
import { RoleForm } from "@/components/record-forms";
import { requireRoleEditor } from "@/lib/auth";
import { PERMISSIONS } from "@/lib/constants";
import { saveRoleAction } from "@/server/admin-actions";

export const metadata = { title: "New role" };

export default async function NewRolePage() {
  const actor = await requireRoleEditor();
  if (actor.role.name !== "ADMIN") redirect("/forbidden");
  return (
    <>
      <PageHeader kicker="Access" title="New role" lede="Custom roles still cannot delete users or edit roles unless the account itself is ADMIN. Those two actions check the role name." />
      <RoleForm
        action={saveRoleAction}
        permissions={PERMISSIONS.map(([key, description]) => ({ key, description }))}
        selected={[]}
        locked={[]}
      />
    </>
  );
}
