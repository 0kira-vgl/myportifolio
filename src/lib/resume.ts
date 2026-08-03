const RESUME_URLS = {
  pt: "/Matheus Tiburcio - CV (PT).pdf",
  en: "/Matheus_Tiburcio - CV (EN).pdf",
} as const;

export function getResumeUrl(locale: string) {
  return locale === "en" ? RESUME_URLS.en : RESUME_URLS.pt;
}
