import type { Metadata } from "next";
import { CallToAction, PageHero, Section, SectionTitle } from "@/components/section";
import { Globe } from "@/components/graphics/globe";
import { Avatar } from "@/components/graphics/avatar";
import { getDict, pageMetadata } from "@/i18n/server";

export const generateMetadata = (): Promise<Metadata> => pageMetadata("about");

export default async function AboutPage() {
  const t = (await getDict()).about;
  return (
    <>
      <PageHero title={t.heroTitle}>
        {t.heroBody}
      </PageHero>
      <Section className="grid items-center gap-8 lg:grid-cols-2">
        <div>
          <h2 className="heading">{t.historyTitle}</h2>
          <ol className="mt-8 space-y-6 border-l border-line pl-6">
            {t.history.map(([year, text]) => (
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
        <SectionTitle title={t.teamTitle}>{t.teamNote}</SectionTitle>
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {t.team.map((person, i) => (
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
