import { Disclaimer } from "@/components/bits";
import { CLEAR_LINE, FIX_LINE } from "@/lib/constants";

export const metadata = { title: "FAQ" };

const items = [
  ["Does Step Check score my fall risk?", "No. It does not compute a clinical fall-risk score. Large numerals on the desk count falls and lists."],
  ["Does a no mean something is wrong with me?", `No. A no names a home item. HOME_GAP files: ${FIX_LINE}`],
  ["What if every answer is yes?", CLEAR_LINE],
  ["Who can delete a user?", "Only an administrator. Staff can edit other household details, but the delete action refuses a staff session."],
  ["Who can change roles?", "Only an administrator. The staff role cannot be given user deletion or role editing, and the server strips those keys if they are submitted."],
  ["What is gapEnabled?", "A settings flag. When it is off, HOME_GAP stays pending and the list is not filed. The answers remain saved."],
  ["Can I upload a photo of the rug?", "No. There is no upload. Describe the room with the room word and the three answers."],
  ["What is in the CSV?", "date, room, rug, light, rail, named, and filing. Yes and no are written as words."],
];

export default function FaqPage() {
  return (
    <article className="section">
      <div className="wrap narrow stack">
        <header className="page-header">
          <p className="kicker">FAQ</p>
          <h1>Straight answers about the list</h1>
        </header>
        <div className="faq">
          {items.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
        <Disclaimer />
      </div>
    </article>
  );
}
