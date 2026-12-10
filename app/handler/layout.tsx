import type { ReactNode } from "react";
import { HexclaveProvider, HexclaveTheme } from "@hexclave/next";
import { getHexclaveServer } from "@/lib/hexclave";

export const dynamic = "force-dynamic";

// Pages de retour d'Hexclave (OAuth, lien magique, erreurs…). Le reste du site n'a pas besoin du provider.
export default function HandlerLayout({ children }: { children: ReactNode }) {
  return (
    <HexclaveProvider app={getHexclaveServer()}>
      <HexclaveTheme>{children}</HexclaveTheme>
    </HexclaveProvider>
  );
}
