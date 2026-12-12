"use client";

import { useEffect } from "react";
import Button from "./_ui/Button";
import styles from "./_ui/doc.module.css";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className={styles.center} id="contenu">
      <div className={styles.code} aria-hidden="true">500</div>
      <h1>Quelque chose a planté</h1>
      <p>Une erreur est survenue de notre côté. Réessaie dans un instant.</p>
      {error.digest && <p className={styles.term}>réf. {error.digest}</p>}
      <div className={styles.row}>
        <Button onClick={reset} size="lg">Réessayer</Button>
        <Button href="/" variant="secondary" size="lg">Retour à l&apos;accueil</Button>
      </div>
    </main>
  );
}
