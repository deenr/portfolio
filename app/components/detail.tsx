import { ReactNode } from "react";
import type { StackItem, ThemedImage } from "../lib/projects";
import { Footer } from "./footer";
import { Screenshot } from "./screenshot";

const column = "mx-auto w-full max-w-2xl";

export function DetailPage({ children }: { children: ReactNode }) {
  return (
    <main
      className="relative mx-auto flex w-full max-w-4xl flex-col gap-12 font-mono min-h-[calc(100vh-3rem)] sm:min-h-[calc(100vh-4rem)]"
      id="main-content"
    >
      {children}
      <div className={`${column} mt-auto`}>
        <Footer />
      </div>
    </main>
  );
}

interface DetailHeaderProps {
  title: string;
  icon?: ReactNode;
  lines: string[];
  children?: ReactNode;
}

export function DetailHeader({ title, icon, lines, children }: DetailHeaderProps) {
  return (
    <header className={`${column} flex flex-col gap-4`}>
      <div>
        <h1 className="flex items-center gap-2 text-base font-medium tracking-tight">
          {icon}
          {title}
        </h1>
        {lines.map((line) => (
          <p key={line} className="text-[var(--muted-foreground)]">
            {line}
          </p>
        ))}
      </div>
      {children}
    </header>
  );
}

export function DetailSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={`${column} flex flex-col gap-3`}>
      <h2 className="text-sm text-[var(--muted-foreground)]">{title}</h2>
      {children}
    </section>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="flex list-disc flex-col gap-1 pl-[18px] text-sm leading-relaxed text-[var(--muted-foreground)]">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function StackList({ items }: { items: StackItem[] }) {
  return (
    <dl className="flex flex-col gap-2">
      {items.map(({ label, value }) => (
        <div key={label} className="flex flex-wrap justify-between gap-x-4">
          <dt className="text-[var(--muted-foreground)]">{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

interface FigureProps {
  src: string | ThemedImage;
  alt: string;
  caption: string;
  priority?: boolean;
}

export function Figure({ src, alt, caption, priority }: FigureProps) {
  return (
    <figure className="flex flex-col gap-2">
      <Screenshot src={src} alt={alt} className="rounded-lg" priority={priority} />
      <figcaption className="text-sm leading-relaxed text-[var(--muted-foreground)]">
        {caption}
      </figcaption>
    </figure>
  );
}

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="self-start py-2 text-sm text-foreground hover:underline underline-offset-[3px]"
    >
      {children} ↗
    </a>
  );
}
