import type { Metadata } from "next";
import { SITE } from "../_content/fr";
import styles from "../_ui/doc.module.css";

export const metadata: Metadata = {
  title: "Confidentialité · ezShell",
  description: "Quelles données ezShell envoie, stocke et ne stocke pas.",
  alternates: { canonical: "/confidentialite" },
};

export default function Confidentialite() {
  return (
    <main className={styles.page} id="contenu">
      <p className={styles.eyebrow}>Légal</p>
      <h1>Politique de confidentialité</h1>
      <p className={styles.lead}>Ce que fait ezShell de tes données, sans jargon.</p>
      <div className={styles.prose}>
        <h2>Ce qui est envoyé quand tu appuies sur Alt+E</h2>
        <ul>
          <li>Ton système d&apos;exploitation et le shell actif.</li>
          <li>Le dossier courant (ton nom d&apos;utilisateur est remplacé par <code>~</code>).</li>
          <li>La dernière commande et son code de sortie.</li>
          <li>La fin de la sortie d&apos;erreur, 4 Ko maximum.</li>
          <li>Ta question, si tu en as posé une.</li>
        </ul>
        <p>
          Avant l&apos;envoi, ezShell masque sur ta machine les mots de passe, clés API, jetons, identifiants dans les URL et clés privées. Un second masquage est appliqué côté serveur. Rien n&apos;est envoyé tant que tu n&apos;as pas déclenché le raccourci.
        </p>

        <h2>Ce qui n&apos;est pas envoyé</h2>
        <p>L&apos;historique complet de ton terminal, le contenu de tes fichiers et tes variables d&apos;environnement.</p>

        <h2>Ce que le serveur conserve</h2>
        <ul>
          <li><strong>Appareils :</strong> une empreinte du jeton de l&apos;appareil et une empreinte de l&apos;adresse IP (pas l&apos;adresse elle-même).</li>
          <li><strong>Quotas :</strong> un compteur de requêtes par jour et par appareil ou compte, et des compteurs de limitation de débit.</li>
          <li><strong>Statistiques techniques :</strong> pour chaque demande, l&apos;offre, le mode, le résultat, le nombre de jetons, la durée et une empreinte irréversible de la demande. Le contenu de la demande n&apos;est pas stocké.</li>
          <li><strong>Compte (optionnel) :</strong> ton adresse e-mail, ton identifiant de connexion (GitHub ou Google) et ton choix d&apos;être prévenu des mises à jour.</li>
          <li><strong>Codes de connexion de terminal :</strong> temporaires, le temps d&apos;approuver un appareil.</li>
          <li><strong>Liste d&apos;information :</strong> ton e-mail, si tu as coché la case sur la page de connexion.</li>
          <li><strong>Journal d&apos;administration :</strong> les actions des administrateurs sur les comptes.</li>
        </ul>

        <h2>Sous-traitants</h2>
        <ul>
          <li>Hébergement du site et de l&apos;API : {SITE.host}</li>
          <li>Connexion au compte (lien magique, GitHub, Google) : un service d&apos;authentification tiers</li>
          <li>Génération des réponses : un fournisseur de modèle d&apos;IA, qui reçoit le contexte masqué décrit plus haut</li>
          <li>Envoi des e-mails de connexion</li>
        </ul>

        <h2>Cookies et stockage local</h2>
        <p>
          Le site utilise un cookie de session quand tu es connecté et ton navigateur retient ton choix de thème (clair ou sombre). Il n&apos;y a pas de publicité ni de pistage sur ce site.
        </p>

        <h2>Tes droits</h2>
        <p>
          Pour accéder à tes données, les corriger ou demander leur suppression, écris à <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. Tu peux aussi révoquer tes appareils depuis ton tableau de bord, et utiliser ezShell sans compte.
        </p>
      </div>
    </main>
  );
}
