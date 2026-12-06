import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CallToAction, PageHero, Section } from "@/components/section";
import { BeforeAfter } from "@/components/graphics/before-after";
import { customers } from "@/content/customers";
import { defaultLocale, type Locale } from "@/i18n/config";
import { alternates, getDict, getLocale } from "@/i18n/server";

const find = (lang: Locale, slug: string) => customers[lang].find((customer) => customer.slug === slug);

// Every URL is generated at build time, so the instant-navigation check is turned off.
export const instant = false;

export function generateStaticParams() {
  return customers[defaultLocale].map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/customers/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const customer = find(await getLocale(), slug);
  if (!customer) return {};
  const { meta } = await getDict();
  return { title: meta.story(customer.company), description: customer.summary, alternates: await alternates(`/customers/${slug}`) };
}

export default async function CustomerPage({ params }: PageProps<"/[lang]/customers/[slug]">) {
  const t = (await getDict()).customersPage;
  const customer = find(await getLocale(), (await params).slug);
  if (!customer) notFound();

  return (
    <>
      <PageHero title={customer.title}>
        {customer.company}, {customer.industry}. {customer.summary}
      </PageHero>
      <Section className="grid gap-10 md:grid-cols-2">
        {customer.metrics.map((metric) => (
          <BeforeAfter key={metric.label} metric={metric} />
        ))}
      </Section>
      <Section className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div className="max-w-[65ch] space-y-10">
          {customer.story.map((part) => (
            <div key={part.heading}>
              <h2 className="title">{part.heading}</h2>
              <p className="mt-3 text-lg leading-8 text-muted">{part.body}</p>
            </div>
          ))}
        </div>
        <figure className="h-fit rounded-sm border border-line bg-panel p-7">
          <blockquote className="text-2xl leading-snug font-semibold">“{customer.quote}”</blockquote>
          <figcaption className="mt-5 text-sm text-muted">
            {customer.company} {customer.person} {t.fictionalQuote}
          </figcaption>
        </figure>
      </Section>
      <CallToAction />
    </>
  );
}
