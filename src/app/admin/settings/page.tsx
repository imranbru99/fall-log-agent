import { Flash, PageHeader } from "@/components/bits";
import { SettingsForm } from "@/components/record-forms";
import { requirePermission } from "@/lib/auth";
import { one } from "@/lib/form";
import { flashMessage } from "@/lib/notices";
import { appSettings } from "@/lib/settings";
import { saveSettingsAction } from "@/server/admin-actions";

export const metadata = { title: "Settings" };

export default async function AdminSettingsPage({ searchParams }: { searchParams: Promise<{ notice?: string }> }) {
  await requirePermission("settings.manage");
  const settings = await appSettings();
  const sp = await searchParams;
  const flash = flashMessage(one(sp.notice));
  return (
    <>
      <PageHeader
        kicker="Settings"
        title="Desk settings"
        lede="gapEnabled controls whether HOME_GAP files lists. It does not change the sentence and it does not create a score."
      />
      {flash ? <Flash tone={flash.tone} text={flash.text} /> : null}
      <SettingsForm action={saveSettingsAction} productName={settings.productName} supportEmail={settings.supportEmail} gapEnabled={settings.gapEnabled} />
    </>
  );
}
