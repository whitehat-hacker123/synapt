import type { Metadata } from "next";
import { CallToAction, PageHero, Section, SectionTitle } from "@/components/section";
import { WorkflowStepper } from "@/components/graphics/workflow-stepper";
import { IntegrationBeams } from "@/components/graphics/integration-beams";
import { ApprovalDemo, RetryTimeline } from "@/components/graphics/feature-visuals";
import { getDict, pageMetadata } from "@/i18n/server";

export const generateMetadata = (): Promise<Metadata> => pageMetadata("product");

export default async function ProductPage() {
  const t = (await getDict()).product;
  return (
    <>
      <PageHero title={t.heroTitle}>
        {t.heroBody}
      </PageHero>
      <Section>
        <SectionTitle title={t.stepper.title}>{t.stepper.body}</SectionTitle>
        <WorkflowStepper />
      </Section>
      <Section className="grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="heading">{t.approval.title}</h2>
          <p className="lead mt-4 mb-8">{t.approval.body}</p>
          <ApprovalDemo />
        </div>
        <div>
          <h2 className="heading">{t.retry.title}</h2>
          <p className="lead mt-4 mb-8">{t.retry.body}</p>
          <RetryTimeline />
        </div>
      </Section>
      <Section>
        <SectionTitle title={t.toolsTitle} />
        <IntegrationBeams />
      </Section>
      <Section>
        <SectionTitle title={t.controlTitle} />
        <dl className="grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2">
          {t.security.map(([term, body]) => (
            <div key={term} className="bg-bg p-6 sm:p-8">
              <dt className="text-lg font-bold">{term}</dt>
              <dd className="mt-2 text-muted">{body}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <CallToAction />
    </>
  );
}
