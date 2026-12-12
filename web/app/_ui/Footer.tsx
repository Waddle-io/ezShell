import Link from "next/link";
import { FOOTER, SITE } from "../_content/fr";
import styles from "./footer.module.css";

/** Pied de page sobre : docs, GitHub, changelog, légal. */
export default function Footer() {
  const L = FOOTER.links;
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.brandName}>
            <img src="/assets/logos/ezshell-symbol-transparent.png" alt="" width={24} height={24} />
            ezShell
          </span>
          <p className={styles.muted}>{FOOTER.tagline}</p>
        </div>

        <div className={styles.cols}>
          <div className={styles.col}>
            <h2>{FOOTER.product}</h2>
            <ul>
              <li><Link href="/#installation">{L.install}</Link></li>
              <li><Link href="/#quotas">{L.quotas}</Link></li>
              <li><Link href="/login">Connexion</Link></li>
            </ul>
          </div>
          <div className={styles.col}>
            <h2>{FOOTER.resources}</h2>
            <ul>
              <li><Link href="/docs">{L.docs}</Link></li>
              <li><Link href="/changelog">{L.changelog}</Link></li>
              <li><a href={SITE.github} target="_blank" rel="noopener noreferrer">{L.github}</a></li>
              <li><a href="/api/v1/health">{L.status}</a></li>
            </ul>
          </div>
          <div className={styles.col}>
            <h2>{FOOTER.legal}</h2>
            <ul>
              <li><Link href="/mentions-legales">{L.mentions}</Link></li>
              <li><Link href="/confidentialite">{L.privacy}</Link></li>
              <li><a href={`mailto:${SITE.email}`}>{L.contact}</a></li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} {SITE.editor}. Licence MIT.</span>
          <span>{FOOTER.by}</span>
        </div>
      </div>
    </footer>
  );
}
