import { ContactForm } from "@/components/record-forms";
import { Flash } from "@/components/bits";
import { one } from "@/lib/form";
import { flashMessage } from "@/lib/notices";
import { appSettings } from "@/lib/settings";
import { site } from "@/lib/site";

export const metadata = { title: "Contact" };

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const sp = await searchParams;
  const flash = flashMessage(one(sp.notice), one(sp.error));
  const settings = await appSettings();
  return (
    <article className="section">
      <div className="wrap grid-2">
        <div className="stack">
          <header className="page-header">
            <p className="kicker">Contact</p>
            <h1>Write the desk</h1>
            <p className="lede">Messages stay in the admin inbox. Step Check does not send email from this form.</p>
          </header>
          {flash ? <Flash tone={flash.tone} text={flash.text} /> : null}
          <ContactForm />
        </div>
        <aside className="card">
          <h2>{site.author}</h2>
          <p>
            <a href={`mailto:${settings.supportEmail}`}>{settings.supportEmail}</a>
          </p>
          <p>
            <a href={site.github}>GitHub</a>
          </p>
          <p className="fine">Ask about a household plan, a staff seat, or a list you want to share with a clinician. Do not send urgent medical details here.</p>
        </aside>
      </div>
    </article>
  );
}
