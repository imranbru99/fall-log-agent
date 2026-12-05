import Link from "next/link";
import { Empty, PageHeader } from "@/components/bits";
import { FallTable } from "@/components/fall-table";
import { requirePermission } from "@/lib/auth";
import { visibleFalls } from "@/lib/records";

export const metadata = { title: "All falls" };

export default async function AdminFallsPage() {
  const user = await requirePermission("falls.read");
  const falls = await visibleFalls(user);
  return (
    <>
      <PageHeader
        kicker="Falls"
        title="Every household fall"
        lede="Staff can read the full desk. Deleting a fall does not delete the person."
        action={
          <Link className="btn btn-moss" href="/desk/falls/new">
            Log a fall
          </Link>
        }
      />
      {falls.length === 0 ? <Empty title="No falls" body="The desk has no falls yet." /> : <FallTable falls={falls} hrefBase="/admin/falls" />}
    </>
  );
}
