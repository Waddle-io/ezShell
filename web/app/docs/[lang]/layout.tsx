import { defineI18nUI } from "fumadocs-ui/i18n";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { RootProvider } from "fumadocs-ui/provider";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { i18n } from "@/lib/i18n";
import { source } from "@/lib/source";
import "../docs.css";

type Lang = (typeof i18n.languages)[number];

const { provider } = defineI18nUI(i18n, {
  translations: {
    fr: {
      displayName: "Français",
      search: "Rechercher",
      searchNoResult: "Aucun résultat",
      toc: "Sur cette page",
      tocNoHeadings: "Aucun titre",
      lastUpdate: "Dernière mise à jour",
      chooseLanguage: "Choisir la langue",
      nextPage: "Page suivante",
      previousPage: "Page précédente",
      chooseTheme: "Thème",
      editOnGithub: "Modifier sur GitHub",
    },
    en: { displayName: "English" },
  },
});

export function generateStaticParams() {
  return i18n.languages.map((lang) => ({ lang }));
}

export default async function Layout({ params, children }: { params: Promise<{ lang: string }>; children: ReactNode }) {
  const { lang } = await params;
  if (!(i18n.languages as readonly string[]).includes(lang)) notFound();

  return (
    <RootProvider
      i18n={provider(lang as Lang)}
      // Même clé de stockage que le site : le choix clair/sombre est partagé.
      theme={{ storageKey: "ezshell-theme", defaultTheme: "system" }}
      search={{ options: { api: "/docs/api/search" } }}
    >
      <DocsLayout
        tree={source.pageTree[lang]}
        i18n
        nav={{ title: "ezShell", url: "/" }}
        links={[
          { text: lang === "fr" ? "Accueil" : "Home", url: "/" },
          { text: "GitHub", url: "https://github.com/Waddle-io/ezShell", external: true },
        ]}
      >
        {children}
      </DocsLayout>
    </RootProvider>
  );
}
