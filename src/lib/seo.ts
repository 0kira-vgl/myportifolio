import type { Metadata } from "next";
import en from "../../messages/en.json";
import pt from "../../messages/pt.json";

export const SITE_URL = "https://matheustiburcio.vercel.app";

type Path = "/" | "/projects";

// o inglês é o padrão e fica sem prefixo
export function localizedPath(locale: string, path: string) {
  if (locale !== "pt") return path;
  return path === "/" ? "/pt" : `/pt${path}`;
}

export function languageAlternates(path: Path) {
  return {
    en: `${SITE_URL}${localizedPath("en", path)}`,
    "pt-BR": `${SITE_URL}${localizedPath("pt", path)}`,
    "x-default": `${SITE_URL}${localizedPath("en", path)}`,
  };
}

export function pageMetadata(locale: string, path: Path): Metadata {
  const messages = locale === "pt" ? pt.Metadata : en.Metadata;
  const isHome = path === "/";
  const title = isHome ? messages.homeTitle : messages.projectsTitle;
  const description = isHome
    ? messages.homeDescription
    : messages.projectsDescription;
  const url = `${SITE_URL}${localizedPath(locale, path)}`;
  const image = {
    url: `/og-${locale === "pt" ? "pt" : "en"}.png`,
    width: 1200,
    height: 630,
    alt: messages.homeTitle,
  };

  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      siteName: "Matheus Tiburcio",
      locale: locale === "pt" ? "pt_BR" : "en_US",
      url,
      title,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Matheus Tiburcio",
  url: SITE_URL,
  jobTitle: "Full Stack Developer",
  worksFor: {
    "@type": "Organization",
    name: "Mind Group",
    url: "https://www.linkedin.com/company/mind-tech/",
  },
  sameAs: [
    "https://github.com/0kira-vgl",
    "https://www.linkedin.com/in/matheus-tiburcio-82a337276/",
  ],
};
