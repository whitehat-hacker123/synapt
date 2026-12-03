import Link from "next/link";
import { CallToAction, Section, SectionTitle } from "@/components/section";
import { RunGraph } from "@/components/graphics/run-graph";
import { Globe } from "@/components/graphics/globe";
import { ActivityHeatmap, ApprovalDemo, RetryTimeline } from "@/components/graphics/feature-visuals";
import { IntegrationBeams } from "@/components/graphics/integration-beams";
import { SavingsCalculator } from "@/components/graphics/savings-calculator";
import { customers } from "@/content/customers";

const tasks = [
  "Process refund requests", "Match invoices", "Provision new-hire accounts", "Remind on contract renewals", "Reorder low stock",
  "Summarize meeting notes", "Verify expense receipts", "Triage and route inquiries",
];

function Feature({ title, body, children }: { title: string; body: string; children: React.ReactNode }) {
  return (
    <article className="grid gap-6 border-t border-line py-10 last:pb-0 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-5">
        <h3 className="title">{title}</h3>
        <p className="mt-3 max-w-[44ch] leading-relaxed text-muted">{body}</p>
      </div>
      <div className="min-w-0 lg:col-span-7">{children}</div>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <section className="border-b border-fg">
        <div className="frame py-10 sm:py-14">
          <RunGraph>
            <h1 className="display">
              <span className="voice-routine">Agents handle the routine.</span>{" "}
              <span className="voice-call">People make the call.</span>
            </h1>
            <p className="lead mt-6 max-w-[52ch]">
              Synapt is an automation platform where AI agents split up the work and stop to ask before anything that is hard to undo.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-solid">Talk to us</Link>
              <Link href="/product" className="btn btn-ghost">Explore the product</Link>
            </div>
          </RunGraph>
        </div>
      </section>

      <section aria-labelledby="tasks-title" className="bg-panel">
        <div className="frame grid gap-6 py-12 lg:grid-cols-12">
          <h2 id="tasks-title" className="title lg:col-span-3">Work you can delegate</h2>
          <ul className="grid gap-x-8 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-4">
            {tasks.map((task) => (
              <li key={task} className="border-t border-line py-3">{task}</li>
            ))}
          </ul>
        </div>
      </section>

      <Section>
        <SectionTitle title="Delegate without the worry">
          You always know what was done, why it paused, and where it will resume.
        </SectionTitle>
        <Feature title="Asks with evidence" body="Every approval request carries the material the agent checked.">
          <ApprovalDemo />
        </Feature>
        <Feature title="Same speed at night" body="Work is handled the moment it arrives, and only items needing approval are gathered for the morning.">
          <ActivityHeatmap />
        </Feature>
        <Feature title="Retry only what failed" body="Finished work is never repeated. If a run is interrupted, it picks up where it stopped.">
          <RetryTimeline />
        </Feature>
      </Section>

      <Section>
        <SectionTitle title="Keep the tools you use">
          Connect email, chat, payments and databases. Select a tool to see agents move to it.
        </SectionTitle>
        <IntegrationBeams />
      </Section>

      <Section>
        <SectionTitle title="How many hours would your team get back?">Move the sliders to see for yourself.</SectionTitle>
        <SavingsCalculator />
      </Section>

      <Section className="grid items-center gap-8 overflow-hidden lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="heading">Runs close to you</h2>
          <p className="lead mt-4 max-w-[44ch]">
            Choose where your data lives from five regions, including Seoul. Drag the globe to spin it.
          </p>
        </div>
        <div className="min-w-0 lg:col-span-7">
          <Globe />
        </div>
      </Section>

      <Section>
        <SectionTitle title="Our customers' days have changed" />
        <ul className="border-b border-line">
          {customers.map((customer) => (
            <li key={customer.slug} className="border-t border-line">
              <Link href={`/customers/${customer.slug}`} className="group grid gap-3 py-8 hover:bg-panel lg:grid-cols-12 lg:gap-8">
                <span className="text-muted lg:col-span-2">{customer.company}</span>
                <span className="heading group-hover:underline lg:col-span-6">{customer.title}</span>
                <span className="max-w-[40ch] text-muted lg:col-span-4">“{customer.quote}”</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CallToAction />
    </>
  );
}
