import { AppShell } from "@/components/shells";
import { requireDesk } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { appSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireDesk();
  const settings = await appSettings();
  const unread = await prisma.notification.count({ where: { userId: user.id, read: false } });
  return (
    <AppShell area="admin" productName={settings.productName} user={user} unread={unread}>
      {children}
    </AppShell>
  );
}
