import Button from "./_ui/Button";
import styles from "./_ui/doc.module.css";

export default function NotFound() {
  return (
    <main className={styles.center} id="contenu">
      <div className={styles.code} aria-hidden="true">404</div>
      <h1>Page introuvable</h1>
      <p>Cette adresse n&apos;existe pas ou plus.</p>
      <div className={styles.term} aria-hidden="true">
        <div>$ cd cette-page</div>
        <div className={styles.e}>cd: no such file or directory</div>
        <div className={styles.d}>Alt+E : retourne à l&apos;accueil.</div>
      </div>
      <div className={styles.row}>
        <Button href="/" size="lg">Retour à l&apos;accueil</Button>
        <Button href="/docs" variant="secondary" size="lg">Docs</Button>
      </div>
    </main>
  );
}
