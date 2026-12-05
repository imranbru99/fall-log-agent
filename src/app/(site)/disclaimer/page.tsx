import { Disclaimer } from "@/components/bits";
import { ProsePage } from "@/components/prose-page";
import { CLEAR_LINE, FIX_LINE } from "@/lib/constants";

export const metadata = { title: "Disclaimer" };

export default function DisclaimerPage() {
  return (
    <ProsePage kicker="Disclaimer" title="Not a diagnosis and not a fall-risk score" lede="Read this before you treat a filing as medical advice. It is not medical advice.">
      <Disclaimer />
      <p>Step Check does not compute a clinical fall-risk score. It does not weigh age, medication, gait, or diagnosis. It does not say a person is likely or unlikely to fall again.</p>
      <p>The only outputs are the three answers, the names of the nos, and one of two sentences. If any answer is no, the sentence is: {FIX_LINE} If every answer is yes, the sentence is: {CLEAR_LINE}</p>
      <p>A clear list is not a clearance to skip a visit. A named list is not a finding of injury. Share the list with a clinician who can look at the person and the home.</p>
      <p>The optional note is for the person who logged the fall. HOME_GAP does not read it and does not turn it into a recommendation.</p>
    </ProsePage>
  );
}
