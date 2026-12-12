import type { Metadata } from "next";
import { SITE } from "../_content/fr";
import styles from "../_ui/doc.module.css";

export const metadata: Metadata = {
  title: "Mentions légales · ezShell",
  alternates: { canonical: "/mentions-legales" },
};

export default function MentionsLegales() {
  return (
    <main className={styles.page} id="contenu">
      <p className={styles.eyebrow}>Légal</p>
      <h1>Mentions légales</h1>
      <p className={styles.lead}>Les informations sur l&apos;éditeur et l&apos;hébergeur du site {SITE.url.replace("https://", "")}.</p>
      <div className={styles.prose}>
        <h2>Éditeur</h2>
        <p><strong>{SITE.editor}</strong>, éditeur du site et du logiciel ezShell.</p>
        <p>Contact : <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>

        <h2>Hébergement</h2>
        <p>Le site est hébergé par <strong>{SITE.host}</strong> (<a href="https://vercel.com" target="_blank" rel="noopener noreferrer">vercel.com</a>).</p>

        <h2>Logiciel et licence</h2>
        <p>
          ezShell est un logiciel libre distribué sous licence MIT. Le code source est disponible sur{" "}
          <a href={SITE.github} target="_blank" rel="noopener noreferrer">GitHub</a>.
        </p>

        <h2>Responsabilité</h2>
        <p>
          ezShell propose des commandes générées par un modèle d&apos;IA. Elles peuvent être inexactes. Relis toujours une commande avant de la valider, en particulier celles marquées à risque moyen ou élevé. L&apos;éditeur ne peut être tenu responsable des conséquences de l&apos;exécution d&apos;une commande.
        </p>

        <h2>Données personnelles</h2>
        <p>Le traitement des données est décrit dans la <a href="/confidentialite">politique de confidentialité</a>.</p>
      </div>
      <p className={styles.note}>Texte rédigé à partir du fonctionnement actuel du service. À faire relire par un juriste avant de s&apos;en servir comme document contractuel.</p>
    </main>
  );
}
