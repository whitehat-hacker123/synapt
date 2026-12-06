import type { Metadata } from "next";
import { LocaleLink } from "@/components/locale-link";
import { CallToAction, PageHero, Section } from "@/components/section";
import { BeforeAfter } from "@/components/graphics/before-after";
import { customers } from "@/content/customers";
import { getDict, getLocale, pageMetadata } from "@/i18n/server";

export const generateMetadata = (): Promise<Metadata> => pageMetadata("customers");

export default async function CustomersPage() {
  const lang = await getLocale();
  const t = (await getDict()).customersPage;
  return (
    <>
      <PageHero title={t.heroTitle}>
        {t.heroBody}
      </PageHero>
      {customers[lang].map((customer) => (
        <Section key={customer.slug} className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-muted">
              {customer.company}, {customer.industry}
            </p>
            <h2 className="heading mt-3">{customer.title}</h2>
            <p className="lead mt-4">{customer.summary}</p>
            <LocaleLink href={`/customers/${customer.slug}`} className="btn btn-ghost mt-8">
              {t.read(customer.company)}
            </LocaleLink>
          </div>
          <div className="self-center rounded-sm border border-line bg-panel p-6">
            <BeforeAfter metric={customer.metrics[0]} />
          </div>
        </Section>
      ))}
      <CallToAction />
    </>
  );
}
