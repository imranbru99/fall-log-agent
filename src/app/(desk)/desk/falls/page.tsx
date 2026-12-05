import Link from "next/link";
import { Empty, Flash, PageHeader } from "@/components/bits";
import { FallTable } from "@/components/fall-table";
import { requireUser } from "@/lib/auth";
import { one } from "@/lib/form";
import { flashMessage } from "@/lib/notices";
import { visibleFalls } from "@/lib/records";

export const metadata = { title: "Falls" };

export default async function FallsPage({ searchParams }: { searchParams: Promise<{ notice?: string; error?: string }> }) {
  const user = await requireUser();
  const sp = await searchParams;
  const flash = flashMessage(one(sp.notice), one(sp.error));
  const falls = await visibleFalls(user);
  return (
    <>
      <PageHeader
        kicker="Falls"
        title="Dated falls"
        lede="Each row is a date, a room word, and the home list. Open a row to see what HOME_GAP filed."
        action={
          <Link className="btn btn-moss" href="/desk/falls/new">
            Log a fall
          </Link>
        }
      />
      {flash ? <Flash tone={flash.tone} text={flash.text} /> : null}
      {falls.length === 0 ? (
        <Empty title="The ledger is empty" body="Log the first fall with a room word such as hall." href="/desk/falls/new" label="Log a fall" />
      ) : (
        <FallTable falls={falls} hrefBase="/desk/falls" />
      )}
    </>
  );
}
