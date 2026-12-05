import { PageHeader } from "@/components/bits";
import { requirePermission } from "@/lib/auth";
import { formatDateTime } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Audit" };

export default async function AuditPage() {
  await requirePermission("audit.read");
  const rows = await prisma.auditLog.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
    include: { actor: { select: { name: true, email: true } } },
  });
  return (
    <>
      <PageHeader kicker="Audit" title="What changed" lede="Sign-ins, fall edits, role changes, job runs, and settings. The newest rows are first." />
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>When</th>
              <th>Actor</th>
              <th>Action</th>
              <th>Entity</th>
              <th>Detail</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{formatDateTime(row.createdAt)}</td>
                <td>{row.actor?.name ?? "System"}</td>
                <td>{row.action}</td>
                <td>{row.entity}</td>
                <td>{row.meta ?? ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
