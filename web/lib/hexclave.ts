import { HexclaveServerApp } from "@hexclave/next";
import { HEXCLAVE_URLS } from "./hexclave-urls";

/**
 * Hexclave (ex Stack Auth) côté serveur : connexion GitHub, Google et lien magique.
 * Variables lues par le SDK : NEXT_PUBLIC_HEXCLAVE_PROJECT_ID, NEXT_PUBLIC_HEXCLAVE_PUBLISHABLE_CLIENT_KEY
 * et HEXCLAVE_SECRET_SERVER_KEY.
 *
 * Création paresseuse : `next build` importe les routes sans que les variables d'environnement
 * soient forcément présentes.
 */
function createApp() {
  return new HexclaveServerApp({ tokenStore: "nextjs-cookie", urls: HEXCLAVE_URLS });
}

export type HexclaveServer = ReturnType<typeof createApp>;

let instance: HexclaveServer | null = null;

export function getHexclaveServer(): HexclaveServer {
  if (!instance) instance = createApp();
  return instance;
}
