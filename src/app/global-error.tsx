"use client"; // Error boundaries must be Client Components

/*
 * Last-resort screen for a failure in the root layout itself. It replaces the layout,
 * so it carries its own <html>, <body> and plain styles.
 */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", fontFamily: "system-ui, sans-serif", background: "#ffffff", color: "#183B66", textAlign: "center", padding: 20 }}>
        <title>Something went wrong · Nara</title>
        <div>
          <h1 style={{ fontSize: 32, margin: 0 }}>Something went wrong</h1>
          <p style={{ color: "#5b6b82", maxWidth: 420, lineHeight: 1.6 }}>That&apos;s on us, not you. Please try again.</p>
          <button
            type="button"
            onClick={() => retry()}
            style={{ height: 49, padding: "0 18px", borderRadius: 12, border: 0, background: "#1e6fd9", color: "#fff", fontSize: 16, fontWeight: 500, cursor: "pointer" }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
