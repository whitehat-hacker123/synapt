import type { Metadata } from "next";
import { CallToAction, PageHero, Section, SectionTitle } from "@/components/section";
import { PricingPlans } from "@/components/pricing-plans";
import { SavingsCalculator } from "@/components/graphics/savings-calculator";
import { pricing } from "@/content/pricing";
import { getDict, getLocale, pageMetadata } from "@/i18n/server";

export const generateMetadata = (): Promise<Metadata> => pageMetadata("pricing");

export default async function PricingPage() {
  const lang = await getLocale();
  const t = (await getDict()).pricing;
  const { plans, comparison, faqs } = pricing[lang];
  return (
    <>
      <PageHero title={t.heroTitle}>{t.heroBody}</PageHero>
      <Section>
        <PricingPlans />
      </Section>
      <Section>
        <SectionTitle title={t.compare} />
        <div className="space-y-6 sm:hidden">
          {plans.map((plan, p) => (
            <section key={plan.name} className="rounded-sm border border-line bg-panel p-5">
              <h3 className="text-lg font-bold">{plan.name}</h3>
              <dl className="mt-3 divide-y divide-line text-sm">
                {comparison.map(([item, ...values]) => (
                  <div key={item} className="flex justify-between gap-4 py-2.5">
                    <dt className="text-muted">{item}</dt>
                    <dd className="text-right">{values[p]}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
        <div className="hidden overflow-x-auto sm:block" tabIndex={0} role="region" aria-label={t.compareLabel}>
          <table className="w-full min-w-[34rem] text-left text-sm">
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="py-3 font-medium text-muted">{t.feature}</th>
                {plans.map((plan) => (
                  <th key={plan.name} scope="col" className="py-3">{plan.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.map(([item, ...values]) => (
                <tr key={item} className="border-b border-line">
                  <th scope="row" className="py-4 font-medium text-muted">{item}</th>
                  {values.map((value, i) => (
                    <td key={i} className="py-4">{value}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <Section>
        <SectionTitle title={t.calculate} />
        <SavingsCalculator />
      </Section>
      <Section>
        <SectionTitle title={t.faq} />
        <div className="divide-y divide-line border-y border-line">
          {faqs.map((faq) => (
            <details key={faq.q} className="group py-5">
              <summary className="cursor-pointer text-lg font-semibold">{faq.q}</summary>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted">{faq.a}</p>
            </details>
          ))}
        </div>
      </Section>
      <CallToAction />
    </>
  );
}
