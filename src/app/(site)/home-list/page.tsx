import { CheckList, Disclaimer } from "@/components/bits";
import { ProsePage } from "@/components/prose-page";

export const metadata = { title: "Home list" };

export default function HomeListPage() {
  return (
    <ProsePage
      kicker="Home list"
      title="Rug, light, and rail"
      lede="The list is fixed. You do not add a fourth clinical question, and you do not grade how serious a no feels."
    >
      <CheckList answers={{ rugSecured: false, lightWorking: true, railPresent: false }} />
      <p>
        The sample above is the hall pattern: rug no, light yes, rail no. The named words are rug and rail. Light stays unnamed because the answer is yes.
      </p>
      <h2>How to answer</h2>
      <p>Rug secured: the rug in that room lies flat and is not free to slide underfoot.</p>
      <p>Light working: the light you use in that room turns on when you try it.</p>
      <p>Rail present: a rail is there to hold in the place you mean, such as a stair or a bath. If you are standing in a room with no rail and none belongs there, answer from what is actually installed. The form does not invent a missing rail into a score.</p>
      <p>A no does not mean you failed a test. It means the job will name that item so you can fix it, ask someone to help, and share the list with a clinician.</p>
      <Disclaimer />
    </ProsePage>
  );
}
