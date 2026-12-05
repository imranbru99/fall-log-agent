import Link from "next/link";
import { Flash, PageHeader } from "@/components/bits";
import { requirePermission } from "@/lib/auth";
import { one } from "@/lib/form";
import { formatDateTime } from "@/lib/format";
import { flashMessage } from "@/lib/notices";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Contacts" };

export default async function ContactsPage({ searchParams }: { searchParams: Promise<{ notice?: string }> }) {
  await requirePermission("messages.read");
  const sp = await searchParams;
  const flash = flashMessage(one(sp.notice));
  const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <>
      <PageHeader kicker="Inbox" title="Contact messages" lede="People write from the public form. The desk stores the message. It does not email a reply." />
      {flash ? <Flash tone={flash.tone} text={flash.text} /> : null}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>When</th>
              <th>From</th>
              <th>Subject</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {messages.map((message) => (
              <tr key={message.id}>
                <td>{formatDateTime(message.createdAt)}</td>
                <td>
                  <Link href={`/admin/contacts/${message.id}`}>{message.name}</Link>
                </td>
                <td>{message.subject}</td>
                <td>{message.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
