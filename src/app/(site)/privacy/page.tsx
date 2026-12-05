import { ProsePage } from "@/components/prose-page";
import { site } from "@/lib/site";

export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <ProsePage kicker="Privacy" title="What the desk stores" lede="Step Check keeps the account and the home list on its own database. It does not sell that data and it does not email it.">
      <p>An account stores a name, email, optional phone, household label, title, role, and a hashed password. The session is an httpOnly JWT signed with HS256. The cookie is not readable by page scripts.</p>
      <p>A fall stores a date, a room word, three yes or no answers, an optional note, and the filing HOME_GAP writes. Notifications store a title and a short body inside the app.</p>
      <p>Contact messages store the name, email, phone, subject, and body you type. Administrators read them in the inbox. The form does not pass the message to an outside mail service.</p>
      <p>There is no file upload, so no photo of a person or a room is stored. There is no payment record because there is no checkout.</p>
      <p>You may ask {site.author} at {site.email} to correct or close an account. Deleting a user is refused while falls still point at that account, and only an administrator can delete the account.</p>
      <p>Passwords are hashed with bcrypt. Audit rows record who changed a user, a role, a fall, or a setting. Staff can read that log when they have the audit permission. They still cannot delete users or edit roles.</p>
    </ProsePage>
  );
}
