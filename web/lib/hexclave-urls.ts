/**
 * Routes de l'application utilisées par Hexclave (redirections après connexion, retours OAuth…).
 * Partagé par l'instance serveur et l'instance navigateur : elles doivent rester identiques.
 * Ces adresses doivent aussi figurer dans les domaines de confiance du projet Hexclave.
 */
export const HEXCLAVE_URLS = {
  home: "/",
  handler: "/handler",
  signIn: "/login",
  afterSignIn: "/dashboard",
  afterSignUp: "/dashboard",
  afterSignOut: "/login",
  oauthCallback: "/handler/oauth-callback",
  magicLinkCallback: "/login/verify",
} as const;
