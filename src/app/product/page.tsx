import type { Metadata } from "next";
import { CallToAction, PageHero, Section, SectionTitle } from "@/components/section";
import { WorkflowStepper } from "@/components/graphics/workflow-stepper";
import { IntegrationBeams } from "@/components/graphics/integration-beams";
import { ApprovalDemo, RetryTimeline } from "@/components/graphics/feature-visuals";

export const metadata: Metadata = {
  title: "Product",
  description: "Describe the work, test the flow it builds, then hand it off.",
};

const security = [
  ["Least privilege", "Each agent is allowed only the tools and scope it needs."],
  ["Audit log", "Records who approved what and what each agent did."],
  ["Data residency", "You choose the region where data is stored."],
  ["Instant stop", "One button halts the agent and holds queued work."],
];

export default function ProductPage() {
  return (
    <>
      <PageHero title="Describe it, test it, hand it off">
        No code required. But you can read everything an agent is about to do.
      </PageHero>
      <Section>
        <SectionTitle title="From one task to full automation">Click a step to see the screen you will get at each stage.</SectionTitle>
        <WorkflowStepper />
      </Section>
      <Section className="grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="heading">It stops when a decision is needed</h2>
          <p className="lead mt-4 mb-8">Set approval rules by amount, target or type of action. Nothing runs before approval.</p>
          <ApprovalDemo />
        </div>
        <div>
          <h2 className="heading">It resumes when interrupted</h2>
          <p className="lead mt-4 mb-8">Each step saves its result, so a retry starts from the point of failure.</p>
          <RetryTimeline />
        </div>
      </Section>
      <Section>
        <SectionTitle title="Handles the hopping between tools" />
        <IntegrationBeams />
      </Section>
      <Section>
        <SectionTitle title="Control always stays with your team" />
        <dl className="grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2">
          {security.map(([term, body]) => (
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
