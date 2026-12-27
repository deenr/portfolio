import { ReactNode } from "react";
import { Opteamal } from "../components/opteamal";
import { Verhaert } from "../components/verhaert";

export type Job = {
  slug: string;
  name: string;
  icon: ReactNode;
  iconColor?: string;
  role: string;
  period: string;
  acquiredBy?: string;
  website: string;
  intro: string;
  highlights: string[];
};

export const jobs: Job[] = [
  {
    slug: "opteamal",
    name: "opteamal",
    icon: <Opteamal className="size-3.5 sm:size-4" />,
    iconColor: "text-primary",
    role: "frontend developer",
    period: "mar 2025 – dec 2026",
    acquiredBy: "teamworks",
    website: "https://opteamalsports.com",
    intro:
      "opteamal is an athlete management system used by over 30 professional football clubs. it brings medical, training and performance work together. i owned frontend features from design to implementation.",
    highlights: [
      "led a major ui overhaul: rebuilt large parts of the interface and set up a lightweight design system as the single source of truth",
      "rebuilt the pdf export, so every report has the same clear, professional layout",
      "owned the reporting features, from ux decisions to the frontend",
      "made data-heavy views respond faster",
    ],
  },
  {
    slug: "verhaert",
    name: "verhaert",
    icon: <Verhaert className="size-3.5 sm:size-4" />,
    role: "frontend developer",
    period: "oct 2022 – dec 2024",
    website: "https://verhaert.digital",
    intro:
      "i built web apps for different clients of an innovation consultancy, with angular and full-stack technologies. my focus was data modeling, state management and long-lived application flows.",
    highlights: [
      "worked on a web app that controls weaving machines: linked related objects and let users move between them without losing temporary changes",
      "built a skill tracking app for over 200 employees with angular, node.js, graphql and postgresql in a monorepo",
      "developed a multilingual pwa with interactive, map-based data visualization",
      "kept codebases healthy with unit tests and regular framework upgrades",
      "worked with other teams to solve problems faster",
    ],
  },
];
