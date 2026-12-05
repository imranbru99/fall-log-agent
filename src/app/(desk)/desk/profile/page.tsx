import { Flash, PageHeader } from "@/components/bits";
import { ProfileForm } from "@/components/record-forms";
import { requireUser } from "@/lib/auth";
import { one } from "@/lib/form";
import { flashMessage } from "@/lib/notices";
import { saveProfileAction } from "@/server/account-actions";

export const metadata = { title: "Profile" };

export default async function ProfilePage({ searchParams }: { searchParams: Promise<{ notice?: string }> }) {
  const user = await requireUser();
  const sp = await searchParams;
  const flash = flashMessage(one(sp.notice));
  return (
    <>
      <PageHeader kicker="Profile" title={user.name} lede="Update the name on the desk. Email changes happen in admin." />
      {flash ? <Flash tone={flash.tone} text={flash.text} /> : null}
      <ProfileForm
        action={saveProfileAction}
        user={{ name: user.name, title: user.title, phone: user.phone, household: user.household, email: user.email }}
      />
    </>
  );
}
