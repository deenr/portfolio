export type ThemedImage = { light: string; dark: string };

export type Project = {
  slug: string;
  date: string;
  summary: string;
  thumbnail: string | ThemedImage;
  /** Set for projects without a detail page, which link straight to the app. */
  externalUrl?: string;
};

export type DemoProject = {
  slug: string;
  subtitle: string;
  intro: string;
  demoUrl: string;
  /** The first is shown large, the others in a grid below it. */
  screenshots: { src: string; caption: string }[];
  features: string[];
  stack: StackItem[];
};

export type StackItem = { label: string; value: string };

/** Every project, newest first. */
export const projects: Project[] = [
  {
    slug: "reentracker",
    date: "september 2026",
    summary: "my own finance app",
    thumbnail: {
      light: "/projects/reentracker-thumb-light.webp",
      dark: "/projects/reentracker-thumb-dark.webp",
    },
  },
  {
    slug: "table",
    date: "february 2026",
    summary: "a data table that shows the status, timing and cache hits of every request",
    thumbnail: "/projects/table-thumb.webp",
    externalUrl: "https://table.deanreymen.be",
  },
  {
    slug: "avatar",
    date: "november 2025",
    summary: "make an avatar from initials, fonts, patterns and gradients",
    thumbnail: "/projects/avatar-thumb.webp",
    externalUrl: "https://avatar.deanreymen.be",
  },
  {
    slug: "rise2role",
    date: "february 2025",
    summary: "a kanban board for job applications",
    thumbnail: "/projects/rise2role-thumb.webp",
  },
  {
    slug: "sphience",
    date: "august 2023",
    summary: "a company website with news and an admin panel",
    thumbnail: "/projects/sphience-thumb.webp",
  },
];

/** Projects whose demo runs in the visitor's browser, shown at /projects/[slug]. */
export const demoProjects: DemoProject[] = [
  {
    slug: "rise2role",
    subtitle: "job application tracker",
    intro:
      "rise2role keeps a job search in one place. every application is a card on a board, from interested to interview.",
    demoUrl: "https://r2r.deanreymen.be/",
    screenshots: [
      { src: "/projects/rise2role.webp", caption: "the board: moving an application to the next stage" },
    ],
    features: [
      "add applications with the company, location, work type and skills",
      "drag applications from one stage to the next",
      "make your own stages, with their own colour and order",
      "share a board with a link",
    ],
    stack: [
      { label: "app", value: "next.js, react, typescript" },
      { label: "styling", value: "tailwind css, shadcn" },
      { label: "original data", value: "supabase, postgres" },
    ],
  },
  {
    slug: "sphience",
    subtitle: "company website with an admin panel",
    intro:
      "sphience is a website for a platform that helps universities share research equipment. visitors read the news, and admins write it.",
    demoUrl: "https://sphience.deanreymen.be/",
    screenshots: [
      { src: "/projects/sphience-editor.webp", caption: "editing an article, section by section" },
      { src: "/projects/sphience-article.webp", caption: "the same article, as visitors see it" },
      { src: "/projects/sphience-news.webp", caption: "the news page" },
      { src: "/projects/sphience-admin.webp", caption: "all articles in the admin panel" },
      { src: "/projects/sphience.webp", caption: "the landing page" },
    ],
    features: [
      "read news articles about the platform",
      "build an article from text, images and quotes, and drag them into the right order",
      "preview an article before saving it",
      "manage users in the admin panel",
    ],
    stack: [
      { label: "app", value: "angular, typescript" },
      { label: "styling", value: "angular material, scss" },
      { label: "original data", value: "supabase" },
    ],
  },
];
