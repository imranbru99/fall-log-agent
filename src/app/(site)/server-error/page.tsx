import Link from "next/link";

export const metadata = { title: "Server error" };

export default function ServerErrorPage() {
  return (
    <article className="section">
      <div className="wrap narrow stack">
        <p className="kicker">Server error</p>
        <h1>If a page fails, the list already saved stays saved</h1>
        <p className="lede">
          This page explains a server fault. It is not a fall record and it is not a diagnosis. Use it when a screen says the desk could not finish.
        </p>
        <p>Try the same action once. If the fall was saved, it remains on the desk with its three answers. HOME_GAP files only when the job runs and gapEnabled is on.</p>
        <p>A fault here does not compute a score and does not change a filing that was already written.</p>
        <Link className="btn" href="/">
          Return home
        </Link>
      </div>
    </article>
  );
}
