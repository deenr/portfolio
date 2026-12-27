import Link from "next/link";
import type { Project } from "../lib/projects";
import { Screenshot } from "./screenshot";

export function ProjectRow({ project }: { project: Project }) {
  const { slug, date, summary, thumbnail, externalUrl } = project;
  const external = externalUrl ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <Link
      href={externalUrl ?? `/projects/${slug}`}
      {...external}
      className="group flex items-center gap-4"
    >
      <span className="w-28 flex-shrink-0">
        <Screenshot src={thumbnail} alt="" className="rounded-md" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="flex flex-wrap items-baseline justify-between gap-x-3">
          <span className="group-hover:underline underline-offset-[3px]">{slug}</span>
          <span className="text-sm text-[var(--muted-foreground)]">{date}</span>
        </span>
        <span className="text-sm text-[var(--muted-foreground)]">{summary}</span>
      </span>
    </Link>
  );
}
