import type { ElementType, ReactNode } from "react";
import styles from "./ui.module.css";

export default function Card({ as: Tag = "div", hover, className = "", children }: { as?: ElementType; hover?: boolean; className?: string; children: ReactNode }) {
  return <Tag className={`${styles.card} ${hover ? styles.cardHover : ""} ${className}`}>{children}</Tag>;
}
