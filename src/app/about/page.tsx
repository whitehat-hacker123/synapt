import type { Metadata } from "next";
import { CallToAction, PageHero, Section, SectionTitle } from "@/components/section";
import { Globe } from "@/components/graphics/globe";
import { Avatar } from "@/components/graphics/avatar";

export const metadata: Metadata = { title: "Company", description: "What Synapt builds and the people who build it." };

const history = [
  ["2023", "Three of us started in Seoul."],
  ["2024", "Released our first agent runtime."],
  ["2025", "Added approval steps and audit logs."],
  ["2026", "Began running in five regions."],
];

const team = [
  { name: "Doyun Han", role: "CEO" },
  { name: "Ian Seo", role: "CTO" },
  { name: "Haram Moon", role: "Head of Design" },
  { name: "Yujin Cha", role: "Head of Customers" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero title="The goal of automation is not to remove people">
        Synapt helps people spend their time where judgment is needed.
      </PageHero>
      <Section className="grid items-center gap-8 lg:grid-cols-2">
        <div>
          <h2 className="heading">How we got here</h2>
          <ol className="mt-8 space-y-6 border-l border-line pl-6">
            {history.map(([year, text]) => (
              <li key={year} className="relative">
                <span className="absolute top-2 -left-[29px] size-2.5 rounded-full bg-run" aria-hidden="true" />
                <p className="font-bold tabular-nums">{year}</p>
                <p className="text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
        <Globe />
      </Section>
      <Section>
        <SectionTitle title="The people behind it">All of them are fictional.</SectionTitle>
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {team.map((person, i) => (
            <li key={person.name} className="overflow-hidden rounded-sm border border-line bg-panel">
              <Avatar variant={i} className="aspect-square w-full" />
              <div className="border-t border-line p-4">
                <p className="font-bold">{person.name}</p>
                <p className="text-sm text-muted">{person.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <CallToAction />
    </>
  );
}
