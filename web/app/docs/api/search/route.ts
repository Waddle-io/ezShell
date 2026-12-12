import { createFromSource } from "fumadocs-core/search/server";
import { source } from "@/lib/source";

// Recherche de la doc (hors de app/api pour ne pas toucher aux routes /api/v1/*).
export const { GET } = createFromSource(source, {
  localeMap: {
    fr: { language: "french" },
    en: { language: "english" },
  },
});
