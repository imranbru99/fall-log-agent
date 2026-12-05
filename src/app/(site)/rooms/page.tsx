import { ProsePage } from "@/components/prose-page";

export const metadata = { title: "Rooms" };

export default function RoomsPage() {
  return (
    <ProsePage
      kicker="Rooms"
      title="One word for the place"
      lede="The room word helps you find the fall later. It does not change which items HOME_GAP names."
    >
      <p>Use a single word: hall, kitchen, stair, bath, bedroom, porch. Capitals are stored in lower case, so Hall and hall are the same label.</p>
      <p>The word is not a body part, not a diagnosis, and not a severity. Two falls in the hall on different dates stay two rows. Each row has its own three answers.</p>
      <p>If the light works in the kitchen and does not work in the hall, those are two lists. The kitchen list does not borrow the hall answers.</p>
      <h2>What the calendar shows</h2>
      <p>The month grid prints the room word on the date of the fall. A large day numeral is the calendar date. It is not a risk number.</p>
    </ProsePage>
  );
}
