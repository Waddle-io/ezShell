import type { ReactNode } from "react";
import styles from "./ui.module.css";

export default function Tag({ tone = "neutral", children }: { tone?: "neutral" | "accent" | "ok" | "warn" | "danger"; children: ReactNode }) {
  const toneClass = { neutral: "", accent: styles.tagAccent, ok: styles.tagOk, warn: styles.tagWarn, danger: styles.tagDanger }[tone];
  return <span className={`${styles.tag} ${toneClass}`}>{children}</span>;
}
