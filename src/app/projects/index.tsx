"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { buttonVariants } from "../../components/ui/button";
import { Cards } from "./cards";
import { Link } from "@/routing";
import { useTranslations } from "next-intl";
import { Title, Subtitle } from "../../components/titleAndSubtitle";
import * as motion from "framer-motion/client";

export function Projects() {
  const t = useTranslations("Projects");

  return (
    <section
      id="projects"
      className="mx-5 pb-28 lg:container lg:w-full lg:max-w-7xl"
    >
      <header className="items-center justify-center pb-5">
        <Title>{t("title")}</Title>
        <Subtitle>{t("subtitle")}</Subtitle>
      </header>

      <Cards />

      <motion.footer
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, ease: "easeOut", delay: 0.2 }}
        className="flex flex-wrap justify-center gap-3 pt-10 lg:pt-12"
      >
        <Link
          href="/projects"
          target="_blank"
          className={buttonVariants({
            className:
              "group gap-2 transition-colors duration-300 hover:border-violet-500 hover:text-violet-600 dark:hover:border-violet-400 dark:hover:text-violet-400",
            variant: "outline",
          })}
        >
          {t("showMore")}
          {/* no hover a seta sai pelo canto e outra entra pelo lado oposto */}
          <span aria-hidden className="motion-safe:animate-nudge">
            <span className="relative block size-5 overflow-hidden">
              <ArrowUpRight className="absolute inset-0 size-5 transition-transform duration-300 group-hover:-translate-y-full group-hover:translate-x-full" />
              <ArrowUpRight className="absolute inset-0 size-5 -translate-x-full translate-y-full transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0" />
            </span>
          </span>
        </Link>
        <a
          href="https://github.com/0kira-vgl?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({
            className: "group gap-3",
            variant: "outline",
          })}
        >
          {t("button")}
          <ArrowRight className="group size-5 -translate-x-2 transition-all group-hover:translate-x-0" />
        </a>
      </motion.footer>
    </section>
  );
}
