import type { Metadata } from "next";
import { LocaleLink } from "@/components/locale-link";
import { PageHero, Section, SectionTitle } from "@/components/section";
import { careers } from "@/content/jobs";
import { getDict, getLocale, pageMetadata } from "@/i18n/server";

export const generateMetadata = (): Promise<Metadata> => pageMetadata("careers");

export default async function CareersPage() {
  const lang = await getLocale();
  const t = (await getDict()).careers;
  const { jobs, benefits } = careers[lang];
  return (
    <>
      <PageHero title={t.heroTitle}>
        {t.heroBody}
      </PageHero>
      <Section>
        <SectionTitle title={t.how} />
        <dl className="grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="bg-bg p-6">
              <dt className="font-bold">{benefit.title}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">{benefit.body}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section>
        <SectionTitle title={t.roles}>{t.rolesNote}</SectionTitle>
        <div className="divide-y divide-line border-y border-line">
          {jobs.map((job) => (
            <details key={job.title} className="py-6">
              <summary className="cursor-pointer">
                <span className="text-xl font-bold">{job.title}</span>
                <span className="mt-1 block text-sm text-muted">
                  {job.team}, {job.type}, {job.place}
                </span>
              </summary>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted">{job.body}</p>
              <LocaleLink href="/contact" className="btn btn-ghost mt-5">{t.contact}</LocaleLink>
            </details>
          ))}
        </div>
      </Section>
    </>
  );
}
