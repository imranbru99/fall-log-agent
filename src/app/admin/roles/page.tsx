import Link from "next/link";
import { Flash, PageHeader } from "@/components/bits";
import { requireDesk } from "@/lib/auth";
import { one } from "@/lib/form";
import { canEditRoles } from "@/lib/permissions";
import { flashMessage } from "@/lib/notices";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Roles" };

export default async function RolesPage({ searchParams }: { searchParams: Promise<{ notice?: string; error?: string }> }) {
  const actor = await requireDesk();
  const sp = await searchParams;
  const flash = flashMessage(one(sp.notice), one(sp.error));
  const roles = await prisma.role.findMany({ include: { _count: { select: { users: true, permissions: true } } }, orderBy: { name: "asc" } });
  return (
    <>
      <PageHeader
        kicker="Access"
        title="Roles"
        lede="ADMIN, STAFF, and USER are built in. Only an administrator can edit them. Staff are refused by the server action."
        action={
          canEditRoles(actor) ? (
            <Link className="btn btn-moss" href="/admin/roles/new">
              New role
            </Link>
          ) : null
        }
      />
      {flash ? <Flash tone={flash.tone} text={flash.text} /> : null}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Role</th>
              <th>People</th>
              <th>Keys</th>
              <th>Built in</th>
            </tr>
          </thead>
          <tbody>
            {roles.map((role) => (
              <tr key={role.id}>
                <td>
                  <Link href={`/admin/roles/${role.id}`}>{role.name}</Link>
                </td>
                <td>{role._count.users}</td>
                <td>{role._count.permissions}</td>
                <td>{role.system ? "yes" : "no"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
