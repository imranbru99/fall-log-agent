import Link from "next/link";
import { PageHeader } from "@/components/bits";
import { requirePermission } from "@/lib/auth";
import { formatDate, roomLabel } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Gaps" };

export default async function AdminGapsPage() {
  await requirePermission("falls.read");
  const gaps = await prisma.gap.findMany({
    include: { fall: { include: { author: true } } },
    orderBy: { updatedAt: "desc" },
  });
  return (
    <>
      <PageHeader kicker="Gaps" title="Filed home lists" lede="Named items are the nos. The filing sentence is stored beside them." />
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Room</th>
              <th>Person</th>
              <th>Named</th>
              <th>Filing</th>
            </tr>
          </thead>
          <tbody>
            {gaps.map((gap) => (
              <tr key={gap.id}>
                <td>
                  <Link href={`/desk/gaps/${gap.id}`}>{formatDate(gap.fall.occurredOn)}</Link>
                </td>
                <td>{roomLabel(gap.fall.room)}</td>
                <td>{gap.fall.author.name}</td>
                <td>{gap.filed ? gap.named || "none" : "waiting"}</td>
                <td>{gap.filed ? gap.filing : "Not filed"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
