import { ProsePage } from "@/components/prose-page";

export const metadata = { title: "Accessibility" };

export default function AccessibilityPage() {
  return (
    <ProsePage kicker="Accessibility" title="Stone, moss, and words" lede="The desk is built to be read without relying on color alone.">
      <p>A skip link is the first control on every page. It moves focus to the main content. Forms use visible labels, and buttons keep a clear focus ring in moss.</p>
      <p>Yes and no are written as words beside the moss check and the stone dash. A named item is also written as rug, light, or rail. Color is a second signal, not the only one.</p>
      <p>Large numerals count records or show a calendar date. Each numeral has a text label such as “Falls logged” or the day number in a month grid. They are not a score that changes meaning by color.</p>
      <p>The dark and light toggle is a button labeled Light or Dark. It stores the choice in this browser. The first visit uses the stone light theme so the moss checks sit on a light ground.</p>
      <p>Motion is limited to a smooth scroll, and that scroll is turned off when the browser asks for reduced motion. The calendar and tables scroll sideways on a narrow screen instead of shrinking the words away.</p>
      <p>If a screen is hard to use, write through the contact page and name the page and the control. We will correct the label or the contrast.</p>
    </ProsePage>
  );
}
