import type { Metadata } from "next";
import Button from "../_ui/Button";
import RichText from "../_ui/RichText";
import { allReleases } from "@/lib/version";
import { SITE } from "../_content/fr";
import styles from "../_ui/doc.module.css";

export const metadata: Metadata = {
  title: "Changelog · ezShell",
  description: "Les notes de version d'ezShell, de la plus récente à la plus ancienne.",
  alternates: { canonical: "/changelog" },
};

const GROUPS = [
  ["important", "À noter en premier"],
  ["added", "Nouveautés"],
  ["fixed", "Corrections"],
] as const;

function formatDate(d: string | null) {
  if (!d) return null;
  const date = new Date(`${d}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return d;
  return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(date);
}

export default function ChangelogPage() {
  const releases = allReleases().filter((r) => r.status === "released").reverse();
  return (
    <main className={styles.page} id="contenu">
      <p className={styles.eyebrow}>Changelog</p>
      <h1>Notes de version</h1>
      <p className={styles.lead}>
        Ce qui change dans ezShell, en langage normal. Pour mettre à jour : <code>ezsh --update</code>.{" "}
        <a href={`${SITE.github}/blob/main/CHANGELOG.md`} target="_blank" rel="noopener noreferrer">Version texte sur GitHub</a>.
      </p>
      {releases.map((r) => (
        <article key={r.version} className={styles.release}>
          <div className={styles.releaseHead}>
            <h2>v{r.version}</h2>
            {r.date && <time dateTime={r.date}>{formatDate(r.date)}</time>}
          </div>
          {GROUPS.map(([key, label]) =>
            r[key].length ? (
              <div key={key} className={styles.group}>
                <h3>{label}</h3>
                <ul>
                  {r[key].map((item) => (
                    <li key={item}><RichText text={item} /></li>
                  ))}
                </ul>
              </div>
            ) : null,
          )}
        </article>
      ))}
      <Button href="/#installation" variant="secondary">Installer ezShell</Button>
    </main>
  );
}
