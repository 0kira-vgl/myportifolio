"use client";

import { useTranslations } from "next-intl";
import { Separator } from "@/components/ui/separator";
import { Link } from "@/routing";
import { CgWebsite } from "react-icons/cg";
import { MdKeyboardArrowRight } from "react-icons/md";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { buttonVariants } from "@/components/ui/button";
import { GoArrowLeft } from "react-icons/go";

export default function Notfound() {
  const t = useTranslations("NotFound");

  return (
    <div className="flex h-screen flex-col items-center justify-center">
      <div className="w-full max-w-xl px-6 lg:px-0">
        <div className="space-y-6 text-center">
          <span className="font-semibold text-slate-800 dark:text-zinc-50">
            404
          </span>
          <h1 className="text-4xl font-semibold sm:text-5xl text-slate-800 dark:text-zinc-50">
            {t("title")}
          </h1>

          <p className="text-base text-zinc-500">
            {t("description")}
          </p>
        </div>

        <div className="mt-14">
          <Link
            href="/"
            className="flex justify-between gap-x-6 py-5 lg:items-center"
          >
            <div>
              <CgWebsite className="size-10 rounded-lg border p-2 shadow-md dark:text-zinc-50" />
            </div>
            <div className="flex-auto">
              <h2 className="mb-1.5 text-base font-semibold leading-6">
                {t("portfolio")}
              </h2>
              <span className="text-sm leading-6">
                {t("portfolioText")}
              </span>
            </div>
            <MdKeyboardArrowRight className="size-5 dark:text-zinc-50" />
          </Link>
          <Separator />

          <a
            href="https://github.com/0kira-vgl"
            target="_blank"
            rel="noopener noreferrer"
            className="flex justify-between gap-x-6 py-5 lg:items-center"
          >
            <div>
              <FaGithub className="size-10 rounded-lg border p-2 shadow-md dark:text-zinc-50" />
            </div>
            <div className="flex-auto">
              <h2 className="mb-1.5 text-base font-semibold leading-6">
                {t("github")}
              </h2>
              <span className="text-sm leading-6">
                {t("githubText")}
              </span>
            </div>
            <MdKeyboardArrowRight className="size-5 dark:text-zinc-50" />
          </a>
          <Separator />

          <a
            href="https://www.linkedin.com/in/matheus-tiburcio-82a337276/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex justify-between gap-x-6 py-5 lg:items-center"
          >
            <div>
              <FaLinkedinIn className="size-10 rounded-lg border p-2 shadow-md dark:text-zinc-50" />
            </div>
            <div className="flex-auto">
              <h2 className="mb-1.5 text-base font-semibold leading-6">
                {t("linkedin")}
              </h2>
              <span className="text-sm leading-6">
                {t("linkedinText")}
              </span>
            </div>
            <MdKeyboardArrowRight className="size-5 dark:text-zinc-50" />
          </a>
          <Separator />
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className={buttonVariants({
              variant: "outline",
              className: "flex items-center justify-center gap-2",
            })}
          >
            <GoArrowLeft className="size-4" />
            {t("back")}
          </Link>
        </div>
      </div>
    </div>
  );
}
