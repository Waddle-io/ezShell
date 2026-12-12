"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Button from "./Button";
import ThemeToggle from "./ThemeToggle";
import { NAV, SITE } from "../_content/fr";
import styles from "./navbar.module.css";

/** Navigation fixe et fine : logo, Docs, Changelog, GitHub, connexion, bouton principal. */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label={NAV.homeLabel} onClick={close}>
          <img src="/assets/logos/ezshell-symbol-transparent.png" alt="" width={26} height={26} />
          <span>
            <span className={styles.brandAccent}>ez</span>Shell
          </span>
        </Link>

        <nav className={styles.links} aria-label={NAV.mainNav}>
          <Link className={styles.link} href="/docs">{NAV.docs}</Link>
          <Link className={styles.link} href="/changelog">{NAV.changelog}</Link>
          <a className={styles.link} href={SITE.github} target="_blank" rel="noopener noreferrer">{NAV.github}</a>
        </nav>

        <div className={styles.actions}>
          <Button className={styles.desktopOnly} href="/login" variant="ghost" size="sm">{NAV.login}</Button>
          <Button href="/#installation" size="sm">{NAV.install}</Button>
          <ThemeToggle />
          <button
            ref={menuBtn}
            type="button"
            className={`${styles.iconBtn} ${styles.menuBtn}`}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={NAV.menu}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu-mobile" className={styles.panel} aria-label={NAV.mainNav}>
          <Link className={styles.link} href="/docs" onClick={close}>{NAV.docs}</Link>
          <Link className={styles.link} href="/changelog" onClick={close}>{NAV.changelog}</Link>
          <a className={styles.link} href={SITE.github} target="_blank" rel="noopener noreferrer">{NAV.github}</a>
          <Link className={styles.link} href="/login" onClick={close}>{NAV.login}</Link>
        </nav>
      )}
    </header>
  );
}
