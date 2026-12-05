import Link from "next/link";
import { Disclaimer, Empty, Stat } from "@/components/bits";
import { FallTable } from "@/components/fall-table";
import { requireUser } from "@/lib/auth";
import { visibleFalls } from "@/lib/records";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const user = await requireUser();
  const falls = await visibleFalls(user);
  const named = falls.filter((fall) => fall.gap?.filed && fall.gap.named);
  const clear = falls.filter((fall) => fall.gap?.filed && !fall.gap.named);
  const waiting = falls.filter((fall) => !fall.gap?.filed);
  const first = user.name.split(" ")[0];
  return (
    <>
      <header className="page-header">
        <p className="kicker">Dashboard</p>
        <h1>Hello, {first}</h1>
        <p className="lede">
          {user.household ? `${user.household}. ` : ""}
          Log a fall, answer the home list, and let HOME_GAP name every no.
        </p>
      </header>
      <div className="grid-3">
        <Stat value={falls.length} label="Falls logged" />
        <Stat value={named.length} label="Lists naming a no" moss />
        <Stat value={clear.length} label="Lists with no gap" />
      </div>
      <div className="cluster">
        <Link className="btn btn-moss" href="/desk/falls/new">
          Log a fall
        </Link>
        <Link className="btn btn-ghost" href="/desk/gaps">
          Open gaps
        </Link>
        {waiting.length > 0 ? <span className="pill">{waiting.length} waiting for HOME_GAP</span> : null}
      </div>
      {falls.length === 0 ? (
        <Empty title="No falls yet" body="The first row needs a date, a room word, and the three answers." href="/desk/falls/new" label="Log a fall" />
      ) : (
        <FallTable falls={falls.slice(0, 8)} hrefBase="/desk/falls" />
      )}
      <Disclaimer compact />
    </>
  );
}
