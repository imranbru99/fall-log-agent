import Link from "next/link";
import { formatDate, roomLabel, yesNo } from "@/lib/format";
import type { FallRow } from "@/lib/records";

export function FallTable({ falls, hrefBase }: { falls: FallRow[]; hrefBase: string }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Room</th>
            <th>Rug</th>
            <th>Light</th>
            <th>Rail</th>
            <th>Named</th>
            <th>Person</th>
          </tr>
        </thead>
        <tbody>
          {falls.map((fall) => (
            <tr key={fall.id}>
              <td>
                <Link href={`${hrefBase}/${fall.id}`}>{formatDate(fall.occurredOn)}</Link>
              </td>
              <td>{roomLabel(fall.room)}</td>
              <td>{yesNo(fall.rugSecured)}</td>
              <td>{yesNo(fall.lightWorking)}</td>
              <td>{yesNo(fall.railPresent)}</td>
              <td>{fall.gap?.filed ? fall.gap.named || "none" : "waiting"}</td>
              <td>{fall.author.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
