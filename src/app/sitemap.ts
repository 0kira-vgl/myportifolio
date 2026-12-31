import type { MetadataRoute } from "next";
import { SITE_URL, languageAlternates, localizedPath } from "@/lib/seo";
import { routing } from "@/routing";

export default function sitemap(): MetadataRoute.Sitemap {
  return (["/", "/projects"] as const).flatMap((path) =>
    routing.locales.map((locale) => ({
      url: `${SITE_URL}${localizedPath(locale, path)}`,
      alternates: { languages: languageAlternates(path) },
    })),
  );
}
