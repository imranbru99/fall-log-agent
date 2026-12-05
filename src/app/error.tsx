"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="section">
      <div className="wrap stack">
        <p className="kicker">Something failed</p>
        <h1>This screen could not finish</h1>
        <p className="lede">The view failed while loading. Falls already saved are unchanged. This is not a diagnosis and not a fall-risk score.</p>
        <button className="btn" type="button" onClick={() => reset()}>
          Try again
        </button>
      </div>
    </section>
  );
}
