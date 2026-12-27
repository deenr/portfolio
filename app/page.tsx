import Link from "next/link";
import Image from "next/image";
import { Teamworks } from "./components/teamworks";
import { UHasselt } from "./components/uhasselt";
import { BrandLink } from "./components/brand-link";
import { BrandDescriptionLink } from "./components/brand-description-link";
import { Footer } from "./components/footer";
import { ProjectRow } from "./components/project-row";
import { Screenshot } from "./components/screenshot";
import { jobs } from "./lib/jobs";
import { projects } from "./lib/projects";

const FEATURED = "reentracker";
const MAIN_PROJECTS = ["rise2role", "sphience"];

export default function Home() {
  const featured = projects.find(({ slug }) => slug === FEATURED);
  const mainProjects = projects.filter(({ slug }) => MAIN_PROJECTS.includes(slug));

  return (
    <>
      <main
        className="relative mx-auto flex max-w-2xl flex-col gap-12 sm:gap-16 font-mono min-h-[calc(100vh-3rem)] sm:min-h-[calc(100vh-4rem)]"
        id="main-content"
      >
        <header className="flex flex-row items-center gap-3">
          <div className="relative size-10 sm:size-12 flex-shrink-0 overflow-hidden rounded-lg">
            <Image
              src="/6Zbcm.webp"
              alt="Dean Reymen"
              fill
              className="object-cover scale-125"
              priority
            />
          </div>
          <div className="flex flex-col">
            <h1 className="font-medium text-base tracking-tight">
              dean reymen
            </h1>
            <p className="text-[var(--muted-foreground)] text-base">
              software engineer
            </p>
          </div>
        </header>

        <section className="flex flex-col gap-4">
          <div className="text-foreground flex flex-col gap-4 text-base leading-relaxed">
            <p>
              working as a software engineer at{" "}
              <BrandLink 
                href="https://teamworks.com"
                icon={<Teamworks className="size-3.5 sm:size-4" />}
                label="teamworks"
              />{" "}
              since december 2025
            </p>
          </div>
        </section>

        <section
          aria-labelledby="experience-heading"
          className="flex flex-col gap-2"
        >
          <p
            className="text-[var(--muted-foreground)] text-sm font-mono"
            id="experience-heading"
          >
            where i&apos;ve worked
          </p>
          <div className="flex flex-col gap-2">
            {jobs.map((job) => (
              <Link
                key={job.slug}
                href={`/work/${job.slug}`}
                className="group flex flex-col py-1"
              >
                <span className="flex flex-wrap items-center justify-between gap-x-2">
                  <BrandLink icon={job.icon} label={job.name} iconColor={job.iconColor} />
                  <span>{job.period}</span>
                </span>
                <span className="text-sm text-[var(--muted-foreground)]">
                  {job.role}
                  {job.acquiredBy && ` · acquired by ${job.acquiredBy}`}
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="education-heading"
          className="flex flex-col gap-2"
        >
          <p
            className="text-[var(--muted-foreground)] text-sm font-mono"
            id="education-heading"
          >
            education
          </p>
          <div className="flex flex-col">
            <BrandDescriptionLink
              href="https://www.uhasselt.be/en"
              icon={<UHasselt className="size-3.5 sm:size-4" />}
              label="uhasselt"
              description="master in ict engineering"
            />
          </div>
        </section>

        <section className="flex flex-col gap-2">
          <p className="text-[var(--muted-foreground)] text-sm font-mono">
            projects
          </p>
          <div className="flex flex-col gap-6 pt-1">
            {featured && (
              <Link
                href={`/projects/${featured.slug}`}
                className="group flex flex-col gap-3"
              >
                <Screenshot
                  src={{
                    light: "/projects/reentracker-dashboard-light.webp",
                    dark: "/projects/reentracker-dashboard-dark.webp",
                  }}
                  alt="reentracker dashboard with demo data"
                  className="rounded-lg"
                />
                <span className="flex flex-col gap-0.5">
                  <span className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <span className="group-hover:underline underline-offset-[3px]">
                      {featured.slug}
                    </span>
                    <span className="text-sm text-[var(--muted-foreground)]">
                      {featured.date}
                    </span>
                  </span>
                  <span className="text-sm text-[var(--muted-foreground)]">
                    {featured.summary}
                  </span>
                </span>
              </Link>
            )}
            {mainProjects.map((project) => (
              <ProjectRow key={project.slug} project={project} />
            ))}
            <Link
              href="/projects"
              className="self-start py-1 text-sm text-foreground hover:underline underline-offset-[3px]"
            >
              view all projects →
            </Link>
          </div>
        </section>

        <section className="flex flex-col gap-2">
          <p className="text-[var(--muted-foreground)] text-sm font-mono">
            pictures
          </p>
          <div className="flex flex-col">
            <Link
              className="group text-foreground hover:text-foreground py-1 transition-colors duration-150 text-base flex items-center justify-between gap-2"
              href="/albums/fujifilm"
            >
              <span className="text-base group-hover:underline underline-offset-[3px]">
                fujifilm
              </span>
              {/* <Arrow className="transition-transform group-hover:translate-x-0.5" /> */}
            </Link>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
