import Link from "next/link";
import { PageHeader } from "@/components/bits";
import { requireUser } from "@/lib/auth";
import { CSV_HEADER } from "@/lib/constants";
import { hasPermission } from "@/lib/permissions";
import { redirect } from "next/navigation";

export const metadata = { title: "Export" };

export default async function ExportPage() {
  const user = await requireUser();
  if (user.role.name !== "USER" && !hasPermission(user, "falls.export")) redirect("/forbidden");
  return (
    <>
      <PageHeader
        kicker="Export"
        title="CSV of the home list"
        lede="One row per fall. Household users download their own rows. Staff and administrators with export permission download every row they can see."
      />
      <article className="card">
        <p className="kicker">Columns</p>
        <p>
          <code>{CSV_HEADER}</code>
        </p>
        <p>Rug, light, and rail are yes or no. Named lists the nos, such as rug, rail. Filing is the sentence HOME_GAP stored, or blank if the job has not run.</p>
        <Link className="btn btn-moss" href="/api/falls/export">
          Download CSV
        </Link>
      </article>
    </>
  );
}
