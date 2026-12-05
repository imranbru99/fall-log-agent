import { ProsePage } from "@/components/prose-page";

export const metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <ProsePage kicker="Terms" title="Use the list as a list" lede="These terms cover the household desk. They are not a care plan.">
      <p>You may log falls you are allowed to record. You are responsible for the room word and the yes or no answers you enter. Step Check files those answers. It does not check them against a visit, a device, or a clinician note.</p>
      <p>Do not use the desk as an emergency service. If someone is hurt, contact local emergency help. The contact form is not monitored as an urgent line.</p>
      <p>Plans listed on the pricing page are descriptions. Buying a plan, if you do, happens by writing to the desk. This application does not charge a card.</p>
      <p>Administrator accounts can create staff and household users. Staff accounts must not be used to delete people or to rewrite roles. The server refuses those actions.</p>
      <p>We may suspend an account that is used to store unrelated content or to probe other households. Household users see only their own falls.</p>
      <p>The software is provided as a record-keeping desk. It does not promise to prevent a fall, and it does not promise that a clear list means a home is safe.</p>
    </ProsePage>
  );
}
