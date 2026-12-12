"use client";

// Dernier filet de sécurité (erreur dans le layout racine) : doit rendre son propre <html>, sans dépendre du CSS du site.
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="fr">
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", background: "#07080a", color: "#f2f4f7", fontFamily: "system-ui, sans-serif", textAlign: "center", padding: 24 }}>
        <main>
          <p style={{ margin: 0, color: "#38bdf8", fontFamily: "ui-monospace, monospace", fontSize: 64, fontWeight: 700 }}>500</p>
          <h1 style={{ margin: "8px 0" }}>Quelque chose a planté</h1>
          <p style={{ color: "#a0a9b6" }}>Une erreur est survenue. Réessaie dans un instant.</p>
          <button type="button" onClick={reset} style={{ marginTop: 16, minHeight: 44, padding: "0 20px", border: 0, borderRadius: 10, background: "#38bdf8", color: "#04131c", font: "600 15px system-ui", cursor: "pointer" }}>
            Réessayer
          </button>
        </main>
      </body>
    </html>
  );
}
