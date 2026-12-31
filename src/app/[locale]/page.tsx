import { unstable_setRequestLocale } from "next-intl/server";
import { pageMetadata, personJsonLd } from "@/lib/seo";
import { Header } from "@/components/header";
import { Projects } from "@/app/projects";
import { Contact } from "@/app/contact";
import { Introduction } from "@/app/introduction";
import { MobileNavBar } from "@/components/mobileNavBar";
import { Skills } from "@/app/skills";
import { AboutMe } from "@/app/aboutMe";
import { BackToTop } from "@/components/backToTop";
import { ActiveSectionProvider } from "@/hooks/useActiveSection";

type Props = { params: { locale: string } };

export function generateMetadata({ params: { locale } }: Props) {
  return pageMetadata(locale, "/");
}

export default function Home({ params: { locale } }: Props) {
  unstable_setRequestLocale(locale);

  return (
    <ActiveSectionProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Header />
      <MobileNavBar />
      <Introduction />
      <AboutMe />
      <Skills />
      <Projects />
      <Contact />
      <BackToTop />
    </ActiveSectionProvider>
  );
}
