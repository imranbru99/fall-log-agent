import { Disclaimer, PageHeader } from "@/components/bits";
import { CLEAR_LINE, FIX_LINE } from "@/lib/constants";

export const metadata = { title: "Guide" };

export default function GuidePage() {
  return (
    <>
      <PageHeader kicker="Guide" title="How to keep the list honest" lede="Use this page when you are about to log a fall or hand a filing to a clinician." />
      <div className="prose">
        <h2>Log the fall</h2>
        <p>Choose the date the fall happened, not the date you remembered to write it down, if you know the day. Use one room word. Hall is a word. “By the back door near the mat” is not.</p>
        <h2>Answer once</h2>
        <p>Rug secured, light working, rail present. If you are unsure, look at the room and answer what is there today. Do not guess a future repair into a yes.</p>
        <h2>Read the filing</h2>
        <p>
          A hall list with rug no, light yes, and rail no names rug and rail, then files: {FIX_LINE}
        </p>
        <p>A list with every yes files: {CLEAR_LINE}</p>
        <h2>If the filing says waiting</h2>
        <p>gapEnabled may be off, or the job has not been run. An administrator or a staff member can run pending jobs from the admin desk. Your answers stay put either way.</p>
        <h2>Share it</h2>
        <p>Open the gap, use the browser print command, or download the CSV. Take the named items with you. The desk will not rank them.</p>
      </div>
      <Disclaimer />
    </>
  );
}
