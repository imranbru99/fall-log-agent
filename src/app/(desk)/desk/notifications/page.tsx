import { Empty, Flash, PageHeader } from "@/components/bits";
import { requireUser } from "@/lib/auth";
import { one } from "@/lib/form";
import { formatDateTime } from "@/lib/format";
import { flashMessage } from "@/lib/notices";
import { prisma } from "@/lib/prisma";
import { markAllNoticesReadAction, markNoticeReadAction } from "@/server/account-actions";
import Link from "next/link";

export const metadata = { title: "Notifications" };

export default async function NotificationsPage({ searchParams }: { searchParams: Promise<{ notice?: string }> }) {
  const user = await requireUser();
  const sp = await searchParams;
  const flash = flashMessage(one(sp.notice));
  const notes = await prisma.notification.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, take: 50 });
  const unread = notes.filter((note) => !note.read).length;
  return (
    <>
      <PageHeader
        kicker="Notifications"
        title="In-app notices"
        lede="HOME_GAP writes here when it files your list. Nothing is emailed."
        action={
          unread > 0 ? (
            <form action={markAllNoticesReadAction}>
              <button className="btn btn-ghost" type="submit">
                Mark all read
              </button>
            </form>
          ) : null
        }
      />
      {flash ? <Flash tone={flash.tone} text={flash.text} /> : null}
      {notes.length === 0 ? (
        <Empty title="No notices" body="A filing or a desk message will show up here." />
      ) : (
        <div className="stack">
          {notes.map((note) => (
            <article className="card" key={note.id}>
              <p className="kicker">
                {note.read ? "Read" : "Unread"} · {formatDateTime(note.createdAt)}
              </p>
              <h2>{note.title}</h2>
              <p>{note.body}</p>
              <div className="cluster">
                {note.href ? <Link href={note.href}>Open</Link> : null}
                {note.read ? null : (
                  <form action={markNoticeReadAction}>
                    <input type="hidden" name="id" value={note.id} />
                    <button className="btn btn-ghost" type="submit">
                      Mark read
                    </button>
                  </form>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
