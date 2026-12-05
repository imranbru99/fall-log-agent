import { ProsePage } from "@/components/prose-page";

export const metadata = { title: "Features" };

const features = [
  ["Fall log", "Each fall has a date and one room word, such as hall. The word is a label so you can find the entry later."],
  ["Fixed home list", "Rug secured, light working, and rail present. Each answer is yes or no. The list does not grow new clinical items."],
  ["HOME_GAP", "The job names every no. Rug no and rail no become the words rug and rail. The filing sentence is stored with the list."],
  ["gapEnabled", "Administrators can pause filing. Pending jobs wait and record that the flag is off. Turning it back on lets the same answers file."],
  ["Calendar and CSV", "The month shows room words on the day. The CSV columns are date, room, rug, light, rail, named, and filing."],
  ["Roles", "Admin, staff, and household user. Staff run jobs and read the desk. They cannot edit roles or delete users."],
];

export default function FeaturesPage() {
  return (
    <ProsePage kicker="Features" title="What the desk actually keeps" lede="Every feature stays inside the home list. Nothing here produces a fall-risk score.">
      <div className="grid-2">
        {features.map(([title, body]) => (
          <article className="card" key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </article>
        ))}
      </div>
      <p>
        Notifications stay in the app. A filed list tells the person who logged the fall. There is no mail queue and no payment form.
      </p>
    </ProsePage>
  );
}
