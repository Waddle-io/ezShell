import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./ui.module.css";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

interface Common {
  variant?: Variant;
  size?: Size;
  block?: boolean;
  className?: string;
  children: ReactNode;
}

type ButtonProps = Common & { href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>;
type LinkProps = Common & { href: string; external?: boolean; ariaLabel?: string };

/** Bouton ou lien stylé. Avec `href`, rend un lien (Link interne, <a> externe). */
export default function Button(props: ButtonProps | LinkProps) {
  const { variant = "primary", size = "md", block, className = "", children } = props;
  const cls = [styles.btn, styles[variant], styles[size], block ? styles.block : "", className].filter(Boolean).join(" ");

  if ("href" in props && props.href !== undefined) {
    const { href, external, ariaLabel } = props;
    if (external || /^(https?:|mailto:)/.test(href)) {
      return (
        <a className={cls} href={href} aria-label={ariaLabel} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {children}
        </a>
      );
    }
    return (
      <Link className={cls} href={href} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  const { variant: _v, size: _s, block: _b, className: _c, children: _ch, href: _h, ...rest } = props as ButtonProps;
  void _v; void _s; void _b; void _c; void _ch; void _h;
  return (
    <button type="button" className={cls} {...rest}>
      {children}
    </button>
  );
}
