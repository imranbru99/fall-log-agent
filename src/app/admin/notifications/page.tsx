import { Flash, PageHeader } from "@/components/bits";
import { NoticeForm } from "@/components/record-forms";
import { requirePermission } from "@/lib/auth";
import { one } from "@/lib/form";
import { flashMessage } from "@/lib/notices";
import { prisma } from "@/lib/prisma";
import { sendNoticeAction } from "@/server/content-actions";

export const metadata = { title: "Notices" };

export default async function AdminNoticesPage({ searchParams }: { searchParams: Promise<{ notice?: string }> }) {
  await requirePermission("notifications.manage");
  const sp = await searchParams;
  const flash = flashMessage(one(sp.notice));
  const users = await prisma.user.findMany({ where: { active: true }, orderBy: { name: "asc" }, select: { id: true, name: true, email: true } });
  return (
    <>
      <PageHeader kicker="Notices" title="Send an in-app notice" lede="The person sees this on their notification list. No email is sent." />
      {flash ? <Flash tone={flash.tone} text={flash.text} /> : null}
      <NoticeForm action={sendNoticeAction} users={users} />
    </>
  );
}
