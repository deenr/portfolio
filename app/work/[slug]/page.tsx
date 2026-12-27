import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  BulletList,
  DetailHeader,
  DetailPage,
  DetailSection,
  ExternalLink,
} from "../../components/detail";
import { jobs } from "../../lib/jobs";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return jobs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const job = jobs.find((entry) => entry.slug === slug);
  return { title: job?.name, description: job?.intro };
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const job = jobs.find((entry) => entry.slug === slug);
  if (!job) notFound();

  const role = job.acquiredBy ? `${job.role} · acquired by ${job.acquiredBy}` : job.role;

  return (
    <DetailPage>
      <DetailHeader
        title={job.name}
        icon={<span className={job.iconColor}>{job.icon}</span>}
        lines={[role, job.period]}
      >
        <p>{job.intro}</p>
      </DetailHeader>
      <DetailSection title="what i did">
        <BulletList items={job.highlights} />
        <ExternalLink href={job.website}>{job.name} website</ExternalLink>
      </DetailSection>
    </DetailPage>
  );
}
