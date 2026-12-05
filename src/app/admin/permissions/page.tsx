import { PageHeader } from "@/components/bits";
import { requireDesk } from "@/lib/auth";
import { STAFF_DENIED } from "@/lib/constants";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Permissions" };

export default async function PermissionsPage() {
  await requireDesk();
  const permissions = await prisma.permission.findMany({
    orderBy: { key: "asc" },
    include: { roles: { include: { role: true } } },
  });
  return (
    <>
      <PageHeader
        kicker="Access"
        title="Permissions"
        lede="The matrix shows which roles hold each key. Server actions still allow user deletion and role edits only when the signed-in role name is ADMIN."
      />
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Key</th>
              <th>Meaning</th>
              <th>Roles</th>
            </tr>
          </thead>
          <tbody>
            {permissions.map((permission) => (
              <tr key={permission.id}>
                <td>{permission.key}</td>
                <td>
                  {permission.description}
                  {STAFF_DENIED.has(permission.key as "users.delete") ? " Staff are refused in the server action." : ""}
                </td>
                <td>{permission.roles.map((row) => row.role.name).sort().join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
