import type { Metadata } from "next";
import { LocaleLink } from "@/components/locale-link";
import { CallToAction, Section, SectionTitle } from "@/components/section";
import { ScrollRail } from "@/components/scroll-rail";
import { HeroStage } from "@/components/hero/hero-stage";
import { Globe } from "@/components/graphics/globe";
import { ProductShowcase } from "@/components/graphics/product-showcase";
import { ToolShowcase } from "@/components/graphics/tool-showcase";
import { ReviewMarquee } from "@/components/graphics/review-marquee";
import { MonthEndRace } from "@/components/graphics/month-end-race";
import { TeamHours } from "@/components/graphics/team-hours";
import { customers } from "@/content/customers";
import { alternates, getDict, getLocale } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return { alternates: await alternates("") };
}

export default async function Home() {
  const lang = await getLocale();
  const t = (await getDict()).home;
  return (
    <>
      <HeroStage>
        <h1 className="display">
          <span className="voice-routine">{t.routine}</span>{" "}
          <span className="voice-call">{t.call}</span>
        </h1>
        <p className="lead mt-6 max-w-[52ch]">
          {t.lead}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <LocaleLink href="/contact" className="btn btn-solid">{t.talk}</LocaleLink>
          <LocaleLink href="/product" className="btn btn-ghost">{t.explore}</LocaleLink>
        </div>
      </HeroStage>

      <section id="tasks" aria-labelledby="tasks-title" className="scroll-mt-16 bg-panel">
        <div className="frame grid gap-6 py-12 lg:grid-cols-12">
          <h2 id="tasks-title" className="title lg:col-span-3">{t.tasksTitle}</h2>
          <ul className="grid gap-x-8 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-4">
            {t.tasks.map((task) => (
              <li key={task} className="border-t border-line py-3">{task}</li>
            ))}
          </ul>
        </div>
      </section>

      <Section>
        <SectionTitle title={t.delegate.title}>
          {t.delegate.body}
        </SectionTitle>
        <ProductShowcase />
      </Section>

      <Section>
        <SectionTitle title={t.tools.title}>
          {t.tools.body}
        </SectionTitle>
        <ToolShowcase />
      </Section>

      <Section>
        <SectionTitle title={t.race.title}>
          {t.race.body}
        </SectionTitle>
        <MonthEndRace />
      </Section>

      <Section>
        <SectionTitle title={t.hours.title}>
          {t.hours.body}
        </SectionTitle>
        <TeamHours />
      </Section>

      <Section className="grid items-center gap-8 overflow-hidden lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="heading">{t.regions.title}</h2>
          <p className="lead mt-4 max-w-[44ch]">
            {t.regions.body}
          </p>
        </div>
        <div className="min-w-0 lg:col-span-7">
          <Globe />
        </div>
      </Section>

      <Section>
        <SectionTitle title={t.customersTitle} />
        <ul className="border-b border-line">
          {customers[lang].map((customer) => (
            <li key={customer.slug} className="border-t border-line">
              <LocaleLink href={`/customers/${customer.slug}`} className="group grid gap-3 py-8 hover:bg-panel lg:grid-cols-12 lg:gap-8">
                <span className="text-muted lg:col-span-2">{customer.company}</span>
                <span className="heading group-hover:underline lg:col-span-6">{customer.title}</span>
                <span className="max-w-[40ch] text-muted lg:col-span-4">“{customer.quote}”</span>
              </LocaleLink>
            </li>
          ))}
        </ul>
      </Section>

      <section aria-labelledby="reviews-title" className="border-t border-line py-20 sm:py-28">
        <div className="frame mb-12 grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h2 id="reviews-title" className="heading lg:col-span-7">{t.reviews.title}</h2>
          <p className="lead lg:col-span-5">{t.reviews.body}</p>
        </div>
        <ReviewMarquee />
      </section>

      <CallToAction />
      <ScrollRail />
    </>
  );
}
