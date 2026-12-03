import Link from "next/link";
import { Logo } from "./logo";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-fg bg-panel">
      <div className="frame grid gap-10 py-14 sm:grid-cols-[1.4fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{site.description}</p>
        </div>
        <nav aria-label="Footer menu" className="grid grid-cols-2 gap-3 text-sm">
          {[...site.nav, { href: "/contact", label: "Contact" }].map((item) => (
            <Link key={item.href} href={item.href} className="text-muted hover:text-fg">
              {item.label}
            </Link>
          ))}
        </nav>
        <p className="border-t border-line pt-6 text-xs leading-relaxed text-muted sm:col-span-2">
          {site.name} is a fictional company made for a portfolio. The customers, testimonials, figures and people are not real.
        </p>
      </div>
    </footer>
  );
}
