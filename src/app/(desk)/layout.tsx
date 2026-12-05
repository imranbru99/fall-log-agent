import { AppShell } from "@/components/shells";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { appSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export default async function DeskLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const settings = await appSettings();
  const unread = await prisma.notification.count({ where: { userId: user.id, read: false } });
  return (
    <AppShell area="desk" productName={settings.productName} user={user} unread={unread}>
      {children}
    </AppShell>
  );
}
