import { Disclaimer, Flash, PageHeader } from "@/components/bits";
import { HouseholdForm } from "@/components/record-forms";
import { requireUser } from "@/lib/auth";
import { one } from "@/lib/form";
import { flashMessage } from "@/lib/notices";
import { appSettings } from "@/lib/settings";
import { saveHouseholdAction } from "@/server/account-actions";

export const metadata = { title: "Settings" };

export default async function DeskSettingsPage({ searchParams }: { searchParams: Promise<{ notice?: string }> }) {
  const user = await requireUser();
  const settings = await appSettings();
  const sp = await searchParams;
  const flash = flashMessage(one(sp.notice));
  return (
    <>
      <PageHeader
        kicker="Settings"
        title="Household desk"
        lede="Your household name is a label. The dark and light control sits in the header. gapEnabled is an administrator flag."
      />
      {flash ? <Flash tone={flash.tone} text={flash.text} /> : null}
      <article className="card">
        <p className="kicker">gapEnabled</p>
        <p className="numeral moss" style={{ fontSize: "3rem" }}>
          {settings.gapEnabled ? "On" : "Off"}
        </p>
        <p>{settings.gapEnabled ? "HOME_GAP can file lists." : "HOME_GAP is waiting. Lists stay unfiled until the flag is on."}</p>
      </article>
      <HouseholdForm action={saveHouseholdAction} household={user.household} />
      <Disclaimer compact />
    </>
  );
}
