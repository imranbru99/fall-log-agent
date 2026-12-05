import Link from "next/link";
import { Empty, PageHeader } from "@/components/bits";
import { requireUser } from "@/lib/auth";
import { formatDate, roomLabel, yesNo } from "@/lib/format";
import { visibleFalls } from "@/lib/records";

export const metadata = { title: "Checklists" };

export default async function ChecklistsPage() {
  const user = await requireUser();
  const falls = await visibleFalls(user);
  return (
    <>
      <PageHeader
        kicker="Checklists"
        title="The three answers"
        lede="Every fall carries the same home list. This view shows only rug, light, and rail."
      />
      {falls.length === 0 ? (
        <Empty title="No lists yet" body="A checklist appears when you log a fall." href="/desk/falls/new" label="Log a fall" />
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Room</th>
                <th>Rug secured</th>
                <th>Light working</th>
                <th>Rail present</th>
              </tr>
            </thead>
            <tbody>
              {falls.map((fall) => (
                <tr key={fall.id}>
                  <td>
                    <Link href={`/desk/checklists/${fall.id}`}>{formatDate(fall.occurredOn)}</Link>
                  </td>
                  <td>{roomLabel(fall.room)}</td>
                  <td>{yesNo(fall.rugSecured)}</td>
                  <td>{yesNo(fall.lightWorking)}</td>
                  <td>{yesNo(fall.railPresent)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
