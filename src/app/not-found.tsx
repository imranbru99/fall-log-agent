import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap narrow stack">
        <p className="kicker">Missing</p>
        <h1>That page is not on the desk</h1>
        <p>The link may be old, or the fall may belong to another household account.</p>
        <Link className="btn" href="/">
          Go to the home page
        </Link>
      </div>
    </section>
  );
}
