import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, SectionTitle } from "@/components/section";
import { benefits, jobs } from "@/content/jobs";

export const metadata: Metadata = { title: "Careers", description: "We are looking for people to work with at Synapt." };

export default function CareersPage() {
  return (
    <>
      <PageHero title="Design the moments where people decide">
        The better automation works, the more the remaining decisions matter. We want teammates to shape those moments.
      </PageHero>
      <Section>
        <SectionTitle title="How we work" />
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
        <SectionTitle title="Open roles">These are fictional postings and no applications are accepted.</SectionTitle>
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
              <Link href="/contact" className="btn btn-ghost mt-5">Get in touch</Link>
            </details>
          ))}
        </div>
      </Section>
    </>
  );
}
