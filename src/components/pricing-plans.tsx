"use client";

import { LocaleLink } from "@/components/locale-link";
import { useDict, useLang } from "@/i18n/client";
import { useState } from "react";
import { Check } from "lucide-react";
import { pricing } from "@/content/pricing";
import { cn } from "@/lib/utils";

export function PricingPlans() {
  const [yearly, setYearly] = useState(true);
  const t = useDict().pricing;
  const { plans } = pricing[useLang()];

  return (
    <>
      <div className="mb-10 flex w-full rounded-sm border border-line bg-panel p-1 sm:inline-flex sm:w-auto" role="group" aria-label={t.period}>
        {[
          { label: t.monthly, value: false },
          { label: t.yearly, value: true },
        ].map((option) => (
          <button
            key={option.label}
            type="button"
            aria-pressed={yearly === option.value}
            onClick={() => setYearly(option.value)}
            className={cn(
              "min-h-10 flex-1 cursor-pointer rounded-sm px-3 text-sm font-medium sm:flex-none sm:px-4",
              yearly === option.value ? "bg-fg text-panel" : "text-muted hover:text-fg",
            )}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3 lg:gap-0">
        {plans.map((plan) => {
          const price = yearly ? plan.yearly : plan.monthly;
          return (
            <article
              key={plan.name}
              className={cn("flex flex-col p-7", plan.featured ? "border-2 border-fg bg-panel" : "border border-line")}
            >
              <h2 className="title">{plan.name}</h2>
              <p className="mt-2 text-sm text-muted">{plan.summary}</p>
              <p className="mt-6 font-display text-5xl font-[760] tracking-tight tabular-nums [font-stretch:80%]">
                {price === null ? t.custom : `$${price.toLocaleString("en-US")}`}
              </p>
              <p className="mt-1 h-5 text-sm text-muted">
                {price !== null && (yearly ? t.billedYearly : t.billedMonthly)}
              </p>
              <ul className="my-7 space-y-3 text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2.5">
                    <Check size={17} className="shrink-0 text-done" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <LocaleLink href="/contact" className={cn("btn mt-auto", plan.featured ? "btn-solid" : "btn-ghost")}>
                {t.contactAbout(plan.name)}
              </LocaleLink>
            </article>
          );
        })}
      </div>
    </>
  );
}
