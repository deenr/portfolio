import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  BulletList,
  DetailHeader,
  DetailPage,
  DetailSection,
  ExternalLink,
  Figure,
  StackList,
} from "../../components/detail";
import { demoProjects, projects } from "../../lib/projects";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return demoProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = demoProjects.find((entry) => entry.slug === slug);
  return { title: slug, description: project?.intro };
}

export default async function DemoProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = demoProjects.find((entry) => entry.slug === slug);
  if (!project) notFound();

  const date = projects.find((entry) => entry.slug === slug)?.date;

  return (
    <DetailPage>
      <DetailHeader title={slug} lines={[project.subtitle, ...(date ? [date] : [])]}>
        <p>{project.intro}</p>
        <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
          the original backend is offline. this demo runs only in your browser: it starts with
          sample data, and changes are saved in local storage on your device.
        </p>
        <ExternalLink href={project.demoUrl}>open demo</ExternalLink>
      </DetailHeader>
      {project.screenshots.map(({ src, caption }, index) => (
        <Figure
          key={src}
          src={src}
          alt={`${slug}: ${caption}`}
          caption={caption}
          priority={index === 0}
        />
      ))}
      <DetailSection title="what it does">
        <BulletList items={project.features} />
      </DetailSection>
      <DetailSection title="built with">
        <StackList items={project.stack} />
      </DetailSection>
    </DetailPage>
  );
}
