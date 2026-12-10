"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { getHexclaveClient } from "@/lib/hexclave-client";

/** Destination du lien magique : un clic confirme la connexion (évite qu'un antivirus de messagerie consomme le lien). */
function safeNext(raw: string | null): string {
  return raw && raw.startsWith("/") && !raw.startsWith("//") ? raw : "/dashboard";
}

function VerifyContent() {
  const params = useSearchParams();
  const router = useRouter();
  const code = params.get("code");
  const next = safeNext(params.get("next"));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(
    code ? null : "Lien de connexion invalide, expiré ou déjà utilisé.",
  );

  async function confirm() {
    if (!code) return;
    setLoading(true);
    setError(null);
    try {
      const result = await getHexclaveClient().signInWithMagicLink(code, { noRedirect: true });
      if (result.status === "error") {
        setError("Lien de connexion invalide, expiré ou déjà utilisé.");
        return;
      }
      router.replace(next);
    } catch {
      setError("Erreur de connexion au serveur.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-brand-block">
          <img className="login-brand-icon" src="/assets/app-icon/ezshell-app-icon.png" alt="" width={32} height={32} />
          <Link href="/" className="login-wordmark">ezShell</Link>
        </div>

        <div className="login-heading">
          <h1 className="login-title">Confirmer la connexion</h1>
          <p className="login-subtitle">Un clic pour ouvrir votre session.</p>
        </div>

        {error && <div className="login-alert login-alert--error" role="alert">{error}</div>}

        {code && !error ? (
          <button type="button" onClick={confirm} disabled={loading} className="login-submit-btn">
            {loading ? "Connexion…" : "Me connecter"}
          </button>
        ) : (
          <Link href="/login" className="login-back-btn">Demander un nouveau lien</Link>
        )}
      </div>
    </div>
  );
}

export default function VerifyPage() {
  return (
    <Suspense fallback={<div className="login-page" />}>
      <VerifyContent />
    </Suspense>
  );
}
