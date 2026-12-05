import { ProsePage } from "@/components/prose-page";
import { site } from "@/lib/site";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <ProsePage
      kicker="About"
      title="A ledger for the room, not a clinic score"
      lede="Step Check is a household desk for one fact pattern: a fall happened, in a room you can name, and three home items are yes or no."
    >
      <p>
        {site.author} built Step Check so a person, a family member, and a staff aide can look at the same short list.
        The product keeps the date, a single room word, and the answers for rug, light, and rail.
      </p>
      <p>
        HOME_GAP is a queued job. It reads those three answers. It names each no. If any item is no, it files one sentence
        asking you to fix that item or ask someone to help, and to share the list with a clinician. If every item is yes,
        it files that there is no gap on this list.
      </p>
      <p>
        The desk does not add the answers into a number. It does not label a person high or low risk. It does not diagnose
        an injury, and it does not tell you whether a fall will happen again. Counts on the dashboard are counts of records.
      </p>
      <p>
        Staff can run the job, read the audit, and keep the public notes. Staff cannot edit roles and cannot delete users.
        Those two actions stay with the administrator, and the server actions refuse a staff session even if a form is posted by hand.
      </p>
      <p>
        There is no checkout, no email sender, no file upload, and no live model reading the room. The media shelf is a catalog of written marks.
      </p>
    </ProsePage>
  );
}
