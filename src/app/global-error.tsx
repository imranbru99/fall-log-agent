"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#e7e5e4", color: "#1c1917", fontFamily: "Georgia, serif" }}>
        <main id="main" style={{ maxWidth: 680, margin: "4rem auto", padding: "0 1.25rem" }}>
          <p style={{ letterSpacing: "0.14em", textTransform: "uppercase", fontFamily: "sans-serif", color: "#3d6b45" }}>Step Check</p>
          <h1>The desk hit a fault</h1>
          <p>This screen failed to render. It is not a diagnosis, and it does not change a fall that was already saved.</p>
          <button
            type="button"
            onClick={() => reset()}
            style={{ background: "#1c1917", color: "#f7f6f3", border: 0, padding: "0.7rem 1rem", marginTop: "1rem" }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
