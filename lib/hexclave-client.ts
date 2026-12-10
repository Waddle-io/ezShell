"use client";

import { HexclaveClientApp } from "@hexclave/next";
import { HEXCLAVE_URLS } from "./hexclave-urls";

/** Client Hexclave pour les pages (login, dashboard…). Les jetons sont stockés dans des cookies, lus côté serveur. */
function createApp() {
  return new HexclaveClientApp({ tokenStore: "nextjs-cookie", urls: HEXCLAVE_URLS });
}

let instance: ReturnType<typeof createApp> | null = null;

export function getHexclaveClient() {
  if (!instance) instance = createApp();
  return instance;
}
