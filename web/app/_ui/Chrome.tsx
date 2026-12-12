"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Navbar et footer sur les pages du site. Le dashboard et l'admin gardent leur propre en-tête d'application. */
export default function Chrome({ navbar, footer, children }: { navbar: ReactNode; footer: ReactNode; children: ReactNode }) {
  const path = usePathname() ?? "";
  const app = path.startsWith("/dashboard") || path.startsWith("/admin") || path.startsWith("/docs");
  return (
    <>
      {!app && navbar}
      <div style={app ? undefined : { paddingTop: "var(--nav-h)" }}>{children}</div>
      {!app && footer}
    </>
  );
}
