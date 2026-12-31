"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowLeft, ChevronDown, LayoutGrid, List } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LanguageToggle } from "@/components/languageToggle";
import { ToggleTheme } from "@/components/toggleTheme";
import { Title, Subtitle } from "@/components/titleAndSubtitle";
import { Link } from "@/routing";
import { Card } from "./card";
import { allProjects, technologies } from "./data";

const VIEWS = [
  { value: "grid", icon: LayoutGrid },
  { value: "list", icon: List },
] as const;

export function AllProjects() {
  const t = useTranslations("Projects");
  const [view, setView] = useState<(typeof VIEWS)[number]["value"]>("grid");
  const [selected, setSelected] = useState<string[]>([]);

  // um projeto aparece se usar qualquer uma das tecnologias marcadas
  const visible = selected.length
    ? allProjects.filter(({ icons }) =>
        icons.some(({ name }) => selected.includes(name)),
      )
    : allProjects;

  const toggle = (name: string, checked: boolean) =>
    setSelected((current) =>
      checked ? [...current, name] : current.filter((item) => item !== name),
    );

  return (
    <div className="mx-auto min-h-screen w-full max-w-7xl px-5 pb-20 pt-6">
      <nav className="flex items-center justify-between">
        <Link href="/" className={buttonVariants({ variant: "ghost" })}>
          <ArrowLeft className="mr-2 size-4" />
          {t("back")}
        </Link>
        <div className="flex gap-2">
          <LanguageToggle />
          <ToggleTheme className="rounded-full" />
        </div>
      </nav>

      <header className="py-10">
        <Title as="h1">{t("allTitle")}</Title>
        <Subtitle className="max-w-md">{t("allSubtitle")}</Subtitle>
      </header>

      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="gap-2">
              {t("filter")}
              {selected.length > 0 && ` (${selected.length})`}
              <ChevronDown className="size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-52">
            {technologies.map((name) => (
              <DropdownMenuCheckboxItem
                key={name}
                checked={selected.includes(name)}
                onCheckedChange={(checked) => toggle(name, checked)}
                // mantém o menu aberto para marcar várias de uma vez
                onSelect={(event) => event.preventDefault()}
              >
                {name}
              </DropdownMenuCheckboxItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem
              disabled={!selected.length}
              onSelect={() => setSelected([])}
            >
              {t("clearFilter")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="flex gap-1">
          {VIEWS.map(({ value, icon: Icon }) => (
            <Button
              key={value}
              size="icon"
              variant={view === value ? "default" : "outline"}
              aria-pressed={view === value}
              aria-label={t(value)}
              title={t(value)}
              onClick={() => setView(value)}
            >
              <Icon className="size-4" />
            </Button>
          ))}
        </div>
      </div>

      <main
        className={
          view === "grid"
            ? "grid gap-8 md:grid-cols-2 lg:grid-cols-3"
            : "flex flex-col gap-6"
        }
      >
        {visible.map(({ id, title, image, demo, repository, icons }) => (
          <Card
            key={id}
            layout={view}
            title={title}
            description={t(`descriptions.${id}`)}
            src={image}
            alt={`${title} preview`}
            demo={demo}
            repository={repository}
            icons={icons}
          />
        ))}
      </main>

      {visible.length === 0 && (
        <p className="text-center text-sm text-zinc-500">{t("empty")}</p>
      )}
    </div>
  );
}
