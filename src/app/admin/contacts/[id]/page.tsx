import { notFound } from "next/navigation";
import { DeleteForm, Flash, PageHeader } from "@/components/bits";
import { requirePermission } from "@/lib/auth";
import { one } from "@/lib/form";
import { formatDateTime } from "@/lib/format";
import { flashMessage } from "@/lib/notices";
import { prisma } from "@/lib/prisma";
import { deleteContactAction, markContactReadAction } from "@/server/content-actions";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ notice?: string }> };

export const metadata = { title: "Message" };

export default async function ContactDetailPage({ params, searchParams }: Props) {
  await requirePermission("messages.read");
  const { id } = await params;
  const sp = await searchParams;
  const flash = flashMessage(one(sp.notice));
  const message = await prisma.contactMessage.findUnique({ where: { id } });
  if (!message) notFound();
  return (
    <>
      <PageHeader kicker={message.status} title={message.subject} lede={`${message.name} · ${message.email} · ${formatDateTime(message.createdAt)}`} />
      {flash ? <Flash tone={flash.tone} text={flash.text} /> : null}
      <article className="card">
        {message.phone ? <p>Phone {message.phone}</p> : null}
        <p>{message.body}</p>
      </article>
      <div className="cluster">
        {message.status !== "read" ? (
          <form action={markContactReadAction}>
            <input type="hidden" name="id" value={message.id} />
            <button className="btn" type="submit">
              Mark read
            </button>
          </form>
        ) : null}
        <DeleteForm action={deleteContactAction} id={message.id} label="Delete message" />
      </div>
    </>
  );
}
