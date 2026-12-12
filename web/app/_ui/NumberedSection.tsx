import type { ReactNode } from "react";
import Tag from "./Tag";
import Reveal from "./Reveal";
import RichText from "./RichText";
import styles from "./section.module.css";

/** Section numérotée (01, 02…) : titre, puces, pastilles et un mini-mockup HTML/CSS. `flip` inverse gauche/droite sur grand écran. */
export default function NumberedSection({ id, n, title, bullets, tags, flip, children }: {
  id?: string;
  n: string;
  title: string;
  bullets: readonly string[];
  tags: readonly string[];
  flip?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`${styles.section} ${flip ? styles.flip : ""}`} aria-labelledby={id ? `${id}-t` : undefined}>
      <Reveal className={styles.text}>
        <span className={styles.num} aria-hidden="true">{n}</span>
        <h3 id={id ? `${id}-t` : undefined} className={styles.title}>{title}</h3>
        <ul className={styles.bullets}>
          {bullets.map((b) => (
            <li key={b}><RichText text={b} /></li>
          ))}
        </ul>
        <div className={styles.tags}>
          {tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </Reveal>
      <Reveal className={styles.visual} delay={120}>{children}</Reveal>
    </section>
  );
}
