import { Disclaimer } from "@/components/bits";
import { FIX_LINE, CLEAR_LINE } from "@/lib/constants";

export const metadata = { title: "How it works" };

const steps = [
  ["Write the fall", "Pick the date and one room word. Hall, kitchen, stair, and bath are words, not diagnoses."],
  ["Answer the three items", "Rug secured, light working, rail present. Yes or no. Leave the note for yourself. The job ignores the note."],
  ["Let HOME_GAP file", "When gapEnabled is on, the job names each no and stores the filing. All yes stores a clear line."],
  ["Share the list", "Open the gap, print it, or download the CSV. Take the named items to a clinician. The page does not interpret them further."],
];

export default function HowPage() {
  return (
    <article className="section">
      <div className="wrap stack">
        <header className="page-header">
          <p className="kicker">How it works</p>
          <h1>From a room word to a filed list</h1>
          <p className="lede">Four steps. The third one is a job, not a score.</p>
        </header>
        <div className="steps">
          {steps.map(([title, body], index) => (
            <article className="step" key={title}>
              <p className="numeral">{index + 1}</p>
              <div className="stack">
                <h2>{title}</h2>
                <p>{body}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="grid-2">
          <article className="card">
            <h2>Any no</h2>
            <p>
              The named words come first. Then the job files: {FIX_LINE}
            </p>
          </article>
          <article className="card">
            <h2>Every yes</h2>
            <p>{CLEAR_LINE}</p>
          </article>
        </div>
        <Disclaimer />
      </div>
    </article>
  );
}
