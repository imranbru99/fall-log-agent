import { SiteFooter, SiteHeader } from "@/components/shells";
import { getCurrentUser, homeFor } from "@/lib/auth";
import { appSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [user, settings] = await Promise.all([getCurrentUser(), appSettings()]);
  return (
    <>
      <SiteHeader name={settings.productName} signedIn={Boolean(user)} home={user ? homeFor(user.role.name) : "/login"} />
      <main id="main">{children}</main>
      <SiteFooter email={settings.supportEmail} />
    </>
  );
}
