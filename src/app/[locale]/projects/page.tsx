import { unstable_setRequestLocale } from "next-intl/server";
import { AllProjects } from "@/app/projects/allProjects";
import { pageMetadata } from "@/lib/seo";

type Props = { params: { locale: string } };

export function generateMetadata({ params: { locale } }: Props) {
  return pageMetadata(locale, "/projects");
}

export default function ProjectsPage({ params: { locale } }: Props) {
  unstable_setRequestLocale(locale);

  return <AllProjects />;
}
