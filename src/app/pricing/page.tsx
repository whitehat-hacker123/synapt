import type { Metadata } from "next";
import { CallToAction, PageHero, Section, SectionTitle } from "@/components/section";
import { PricingPlans } from "@/components/pricing-plans";
import { SavingsCalculator } from "@/components/graphics/savings-calculator";
import { comparison, faqs, plans } from "@/content/pricing";

export const metadata: Metadata = { title: "Pricing", description: "Plans sized to your team and run volume." };

export default function PricingPage() {
  return (
    <>
      <PageHero title="Pay for what you delegate">One task completed end to end counts as one run. Steps are not counted.</PageHero>
      <Section>
        <PricingPlans />
      </Section>
      <Section>
        <SectionTitle title="Compare at a glance" />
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
        <div className="hidden overflow-x-auto sm:block" tabIndex={0} role="region" aria-label="Plan comparison table">
          <table className="w-full min-w-[34rem] text-left text-sm">
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="py-3 font-medium text-muted">Feature</th>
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
        <SectionTitle title="Start by calculating the time you get back" />
        <SavingsCalculator />
      </Section>
      <Section>
        <SectionTitle title="Frequently asked questions" />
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
