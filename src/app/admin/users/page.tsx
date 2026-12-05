import Link from "next/link";
import { Flash, PageHeader } from "@/components/bits";
import { requirePermission } from "@/lib/auth";
import { one } from "@/lib/form";
import { flashMessage } from "@/lib/notices";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Users" };

export default async function UsersPage({ searchParams }: { searchParams: Promise<{ notice?: string; error?: string }> }) {
  await requirePermission("users.read");
  const sp = await searchParams;
  const flash = flashMessage(one(sp.notice), one(sp.error));
  const users = await prisma.user.findMany({
    include: { role: true, _count: { select: { falls: true } } },
    orderBy: { name: "asc" },
  });
  return (
    <>
      <PageHeader
        kicker="Accounts"
        title="Users"
        lede="Staff can update a household account. Only an administrator can delete one."
        action={
          <Link className="btn btn-moss" href="/admin/users/new">
            New user
          </Link>
        }
      />
      {flash ? <Flash tone={flash.tone} text={flash.text} /> : null}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Falls</th>
              <th>Active</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>
                  <Link href={`/admin/users/${user.id}`}>{user.name}</Link>
                </td>
                <td>{user.email}</td>
                <td>{user.role.name}</td>
                <td>{user._count.falls}</td>
                <td>{user.active ? "yes" : "no"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
