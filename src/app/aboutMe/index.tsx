"use client";

import { Title, Subtitle } from "../../components/titleAndSubtitle";
import { Timeline } from "./timeline";
import { TypewriterBio } from "./typewriterBio";
import { useTranslations } from "next-intl";

export function AboutMe() {
  const t = useTranslations("AboutMe");

  return (
    <section
      id="aboutMe"
      className="container mx-auto pb-28 lg:w-full lg:max-w-7xl"
    >
      <header className="items-center justify-center pb-5">
        <Title>{t("title")}</Title>
        <Subtitle>{t("subtitle")}</Subtitle>
      </header>

      <div className="md:flex">
        <div className="md:grid md:grid-cols-2">
          <div className="pb-10 md:max-w-[540px] md:pb-0">
            <TypewriterBio />
          </div>

          <Timeline />
        </div>
      </div>
    </section>
  );
}
