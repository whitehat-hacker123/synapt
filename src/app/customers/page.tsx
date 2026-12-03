import type { Metadata } from "next";
import Link from "next/link";
import { CallToAction, PageHero, Section } from "@/components/section";
import { BeforeAfter } from "@/components/graphics/before-after";
import { customers } from "@/content/customers";

export const metadata: Metadata = { title: "Customers", description: "Fictional customer stories comparing before and after automation in numbers." };

export default function CustomersPage() {
  return (
    <>
      <PageHero title="What changed was the order of work">
        Stories of teams that went from checking everything to checking only exceptions. The companies and figures below are all fictional.
      </PageHero>
      {customers.map((customer) => (
        <Section key={customer.slug} className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-muted">
              {customer.company}, {customer.industry}
            </p>
            <h2 className="heading mt-3">{customer.title}</h2>
            <p className="lead mt-4">{customer.summary}</p>
            <Link href={`/customers/${customer.slug}`} className="btn btn-ghost mt-8">
              Read the {customer.company} story
            </Link>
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
