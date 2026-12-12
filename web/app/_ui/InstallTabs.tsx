"use client";

import { useRef, useState } from "react";
import CopyCommand from "./CopyCommand";
import styles from "./install.module.css";

interface Shell { id: string; label: string; file: string; line: string }

/** Onglets par shell (flèches gauche/droite, Début/Fin) avec la ligne à copier. */
export default function InstallTabs({ shells }: { shells: readonly Shell[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKey(e: React.KeyboardEvent) {
    const last = shells.length - 1;
    let next = active;
    if (e.key === "ArrowRight") next = active === last ? 0 : active + 1;
    else if (e.key === "ArrowLeft") next = active === 0 ? last : active - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
  }

  const s = shells[active];
  return (
    <div>
      <div role="tablist" aria-label="Choisis ton shell" className={styles.tabs} onKeyDown={onKey}>
        {shells.map((sh, i) => (
          <button
            key={sh.id}
            ref={(el) => { refs.current[i] = el; }}
            role="tab"
            id={`tab-${sh.id}`}
            aria-selected={i === active}
            aria-controls={`panel-${sh.id}`}
            tabIndex={i === active ? 0 : -1}
            className={`${styles.tab} ${i === active ? styles.tabOn : ""}`}
            onClick={() => setActive(i)}
            type="button"
          >
            {sh.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`panel-${s.id}`} aria-labelledby={`tab-${s.id}`} className={styles.panel}>
        <p className={styles.file}>À la fin de <code>{s.file}</code></p>
        <CopyCommand value={s.line} prompt={false} label={`Copier la ligne ${s.label}`} />
      </div>
    </div>
  );
}
