"use client";
export default function ErrorView({ reset }: { reset: () => void }) {
  return (
    <section className="wrap band">
      <h1>Workspace unavailable.</h1>
      <p>Check your connection or contact Zyreon.</p>
      <button className="btn" onClick={reset}>
        Retry
      </button>
    </section>
  );
}
