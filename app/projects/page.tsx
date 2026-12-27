import type { Metadata } from "next";
import { DetailHeader, DetailPage } from "../components/detail";
import { ProjectRow } from "../components/project-row";
import { projects } from "../lib/projects";

export const metadata: Metadata = {
  title: "all projects",
  description: "all projects by dean reymen",
};

export default function ProjectsPage() {
  return (
    <DetailPage>
      <DetailHeader title="all projects" lines={[]} />
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
        {projects.map((project) => (
          <ProjectRow key={project.slug} project={project} showDestination />
        ))}
      </div>
    </DetailPage>
  );
}
