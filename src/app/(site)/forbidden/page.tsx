import Link from "next/link";
import { Flash } from "@/components/bits";
import { one } from "@/lib/form";
import { flashMessage } from "@/lib/notices";

export const metadata = { title: "Forbidden" };

export default async function ForbiddenPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const sp = await searchParams;
  const flash = flashMessage(undefined, one(sp.error));
  return (
    <article className="section">
      <div className="wrap narrow stack">
        <p className="kicker">Forbidden</p>
        <h1>That action stays with an administrator</h1>
        <p className="lede">Staff can run HOME_GAP and keep the desk. Staff cannot edit roles or delete users. The server action refused this request.</p>
        {flash ? <Flash tone={flash.tone} text={flash.text} /> : null}
        <div className="cluster">
          <Link className="btn" href="/admin">
            Back to admin
          </Link>
          <Link className="btn btn-ghost" href="/desk">
            Open the desk
          </Link>
        </div>
      </div>
    </article>
  );
}
