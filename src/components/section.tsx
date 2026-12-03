import Link from "next/link";
import { cn } from "@/lib/utils";

export function Section({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line first:border-t-0">
      <div className={cn("frame py-20 sm:py-28", className)}>{children}</div>
    </section>
  );
}

export function SectionTitle({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-12 grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-8">
      <h2 className="heading lg:col-span-7">{title}</h2>
      {children && <p className="lead max-w-[52ch] lg:col-span-5">{children}</p>}
    </div>
  );
}

export function PageHero({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-b border-fg">
      <div className="frame grid gap-8 py-16 sm:py-24 lg:grid-cols-12 lg:items-end">
        <h1 className="display lg:col-span-8">{title}</h1>
        <p className="lead max-w-[48ch] lg:col-span-4">{children}</p>
      </div>
    </section>
  );
}

/** The closing section is itself an approval request: the visitor is the person who decides. */
export function CallToAction() {
  return (
    <Section className="grid gap-10 lg:grid-cols-12 lg:items-center">
      <div className="lg:col-span-6">
        <h2 className="heading">Hand off your first task</h2>
        <p className="lead mt-4 max-w-[46ch]">
          Tell us which task you want to automate, and we will start by designing where a person&apos;s approval is needed.
        </p>
      </div>
      <div className="approval bg-hold lg:col-span-5 lg:col-start-8">
        <h3 className="title">Approve your first automation?</h3>
        <ul className="mt-5 divide-y divide-fg/25 border-y border-fg/25">
          <li className="py-3">We mark every step that needs a person.</li>
          <li className="py-3">You test it on past tasks before anything runs.</li>
          <li className="py-3">One button stops it at any time.</li>
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/contact" className="btn btn-approve">Approve and talk to us</Link>
          <Link href="/pricing" className="btn btn-reject">See pricing first</Link>
        </div>
      </div>
    </Section>
  );
}
