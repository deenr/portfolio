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
    title: "multiple currencies",
    text: "an expense can be in any of 152 currencies. each one keeps the amount i typed and its converted value, at the rate from when i recorded it. totals only add up the converted values, so a past month never changes because today’s rate did.",
  },
  {
    title: "travel day rules",
    text: "one country can have two limits at once. spain has the schengen rule of 90 days in any 180, and a separate 183-day test for tax. on a day i cross a border, only the country i arrive in counts it.",
  },
  {
    title: "row-level security",
    text: "the browser talks to the database directly, so hiding things in the interface protects nothing. postgres checks who owns each row on every read and write, and tests cover those rules.",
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
