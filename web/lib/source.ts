import { docs } from "@/.source";
import { loader } from "fumadocs-core/source";
import * as icons from "lucide-react";
import { createElement } from "react";
import { i18n } from "./i18n";

export const source = loader({
  baseUrl: "/docs",
  // Les routes sont /docs/<langue>/... (et non /<langue>/docs/...), comme les liens écrits dans les pages.
  url: (slugs, locale) => `/docs/${locale ?? i18n.defaultLanguage}${slugs.length ? `/${slugs.join("/")}` : ""}`,
  i18n,
  source: docs.toFumadocsSource(),
  // Les en-têtes des pages et des menus donnent le nom d'une icône lucide (icon: Rocket).
  icon(name) {
    if (!name) return;
    const Icon = (icons as unknown as Record<string, React.ComponentType | undefined>)[name];
    return Icon ? createElement(Icon) : undefined;
  },
});
