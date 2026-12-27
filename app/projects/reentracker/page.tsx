import type { Metadata } from "next";
import {
  DetailHeader,
  DetailPage,
  DetailSection,
  Figure,
  StackList,
} from "../../components/detail";

export const metadata: Metadata = {
  title: "reentracker",
  description:
    "a personal finance app i built for myself. it shows what i own, what i spend each month, and how many days i have spent in each country.",
};

const screens = [
  { name: "expenses", caption: "expenses: what i spent this month, and what is left" },
  { name: "budget", caption: "budget: what came in, what went out, and what is left" },
  { name: "investments", caption: "investments: what each asset cost and what it is worth now" },
  { name: "travel", caption: "travel: days per country, measured against each rule" },
];

const hardParts = [
  {
    title: "the mcp server",
    text: "i built an mcp server, so an ai assistant can read my expenses and add new ones. it runs as an edge function, signs in with oauth, and uses the same validation and database rules as the app.",
  },
  {
    title: "letting an ai change real data",
    text: "an assistant can misread a receipt, so it has to say which values it guessed. those expenses are saved as drafts and stay out of the totals until i check them. a delete takes two steps, and is refused if anything changed in between.",
  },
  {
    title: "a backup that really restores",
    text: "exporting is easy, putting the data back is not. a new database gives every record a new id, so the restore adds the tables in the right order and rebuilds every link between them.",
  },
  {
    title: "testing without touching my own data",
    text: "the app holds my real finances, so a test must never reach them by accident. unit tests can’t use the network at all, and the database tests refuse to start on a database they don’t recognise.",
  },
];

const stack = [
  { label: "app", value: "vue 3, typescript, vite" },
  { label: "styling", value: "tailwind css" },
  { label: "data", value: "supabase, postgres, drizzle orm" },
  { label: "tests", value: "vitest, playwright" },
];

function screenshot(name: string) {
  return {
    light: `/projects/reentracker-${name}-light.webp`,
    dark: `/projects/reentracker-${name}-dark.webp`,
  };
}

export default function ReentrackerPage() {
  return (
    <DetailPage>
      <DetailHeader title="reentracker" lines={["personal finance app", "started september 2026"]}>
        <p>
          an app i built for myself. it shows what i own, what i spend each month, and how many
          days i have spent in each country.
        </p>
        <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
          it is private and closed to the public, so you can’t create an account. the screenshots
          use demo data.
        </p>
      </DetailHeader>
      <Figure
        src={screenshot("dashboard")}
        alt="reentracker dashboard with demo data"
        caption="the dashboard: net worth, this month against its budget, and where i am now"
        priority
      />
      <DetailSection title="why i built it">
        <p>
          i wanted more insight into what comes in, what goes out, and what my investments do.
        </p>
      </DetailSection>
      <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
        {screens.map(({ name, caption }) => (
          <Figure
            key={name}
            src={screenshot(name)}
            alt={`reentracker ${name} with demo data`}
            caption={caption}
          />
        ))}
      </div>
      <DetailSection title="the hard parts">
        <div className="flex flex-col gap-6">
          {hardParts.map(({ title, text }) => (
            <div key={title} className="flex flex-col gap-1">
              <h3 className="font-medium">{title}</h3>
              <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">{text}</p>
            </div>
          ))}
        </div>
      </DetailSection>
      <DetailSection title="built with">
        <StackList items={stack} />
      </DetailSection>
    </DetailPage>
  );
}
