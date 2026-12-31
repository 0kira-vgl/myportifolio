"use client";

import { useTranslations } from "next-intl";
import { Card } from "./card";
import { featuredProjects, type Project } from "./data";

export function Cards() {
  const t = useTranslations("Projects.descriptions");
  const [top, bottom] = featuredProjects;

  const renderCard = (
    { id, title, image, demo, repository, icons }: Project,
    sizes?: string,
  ) => (
    <Card
      key={id}
      title={title}
      description={t(id)}
      src={image}
      alt={`${title} preview`}
      demo={demo}
      repository={repository}
      sizes={sizes}
      icons={icons}
    />
  );

  return (
    <main>
      <div className="mb-8 gap-8 space-y-8 lg:grid lg:grid-cols-2 lg:space-y-0">
        {top.map((item) => renderCard(item))}
      </div>

      <div className="gap-8 space-y-8 lg:grid lg:grid-cols-3 lg:space-y-0">
        {bottom.map((item) =>
          renderCard(item, "(min-width: 1024px) 400px, 100vw"),
        )}
      </div>
    </main>
  );
}
