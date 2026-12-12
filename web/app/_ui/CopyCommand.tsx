"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./ui.module.css";

/** Commande copiable (bouton « Copier »). `prompt` = false pour une ligne sans « $ ». */
export default function CopyCommand({ value, label = "Copier la commande", prompt = true }: { value: string; label?: string; prompt?: boolean }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = value;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch { /* copie impossible : rien à signaler */ }
      ta.remove();
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className={styles.copy}>
      {prompt && <span className={styles.copyPrompt} aria-hidden="true">$</span>}
      <code className={styles.copyCode}>{value}</code>
      <button type="button" className={`${styles.copyBtn} ${copied ? styles.copied : ""}`} onClick={copy} aria-label={label}>
        {copied ? "Copié ✓" : "Copier"}
      </button>
      <span className="sr-only" role="status">{copied ? "Commande copiée" : ""}</span>
    </div>
  );
}
