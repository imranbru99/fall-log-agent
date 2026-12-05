import Link from "next/link";
import { Empty, PageHeader } from "@/components/bits";
import { requireUser } from "@/lib/auth";
import { formatDate, roomLabel } from "@/lib/format";
import { visibleFalls } from "@/lib/records";

export const metadata = { title: "Gaps" };

export default async function GapsPage() {
  const user = await requireUser();
  const falls = await visibleFalls(user);
  return (
    <>
      <PageHeader
        kicker="Gaps"
        title="What HOME_GAP filed"
        lede="A named list shows every no. A clear list says there is no gap on this list. Neither line is a fall-risk score."
      />
      {falls.length === 0 ? (
        <Empty title="No gaps yet" body="Log a fall and run HOME_GAP." href="/desk/falls/new" label="Log a fall" />
      ) : (
        <div className="stack">
          {falls.map((fall) => (
            <article className="card" key={fall.id}>
              <p className="kicker">
                {formatDate(fall.occurredOn)} · {roomLabel(fall.room)}
              </p>
              {fall.gap?.filed ? (
                <>
                  <h2>{fall.gap.named || "No named items"}</h2>
                  <p>{fall.gap.filing}</p>
                  <Link href={`/desk/gaps/${fall.gap.id}`}>Open filing</Link>
                </>
              ) : (
                <p>Waiting for HOME_GAP.</p>
              )}
            </article>
          ))}
        </div>
      )}
    </>
  );
}
