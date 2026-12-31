import type { Metadata } from "next";
import { AllProjects } from "@/app/projects/allProjects";

export const metadata: Metadata = {
  title: "Matheus Tiburcio | Projects",
};

export default function ProjectsPage() {
  return <AllProjects />;
}
