"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useInView } from "motion/react";
import { Pause, Play } from "lucide-react";
import { companies, reviewRows, type Review } from "@/content/reviews";
import { useDict, useLang } from "@/i18n/client";
import { cn } from "@/lib/utils";

/* A review as a tag with a punched hole, like a label hanging from a parcel. */
function Tag({ review, copy }: { review: Review; copy: boolean }) {
  const company = companies[review.company];
  return (
    <li aria-hidden={copy || undefined} className={cn("review-tag flex flex-col rounded-sm border border-line bg-panel p-6 sm:p-9", copy && "review-copy")}>
      <p className="flex items-center gap-3 border-b border-dashed border-line pb-4 text-base text-muted">
        <span className="size-3 shrink-0 rounded-full border border-fg/40 bg-bg" aria-hidden="true" />
        {review.task}
      </p>
      <blockquote className="mt-6 mb-8 text-2xl leading-snug font-bold sm:text-[2rem] sm:leading-tight">“{review.quote}”</blockquote>
      <div className="mt-auto flex items-center gap-4">
        <span className="grid size-14 shrink-0 place-items-center rounded-sm bg-raised">
          <Image src={company.logo} alt="" width={36} height={36} unoptimized className="size-9 object-contain" />
        </span>
        <p className="min-w-0 text-base leading-snug">
          <span className="block font-semibold">{company.name}</span>
          <span className="block text-muted">{review.role}</span>
        </p>
      </div>
    </li>
  );
}

export function ReviewMarquee() {
  const lang = useLang();
  const d = useDict().reviews;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [paused, setPaused] = useState(false);
  return (
    <div ref={ref} data-running={inView && !paused}>
      <div className="space-y-4">
        {reviewRows[lang].map((row, r) => (
          <div key={r} className="review-row">
            <ul className={cn("review-track", r === 1 && "review-track-right")}>
              {/* Four copies: the track slides by half its width, and half is wider than large screens. */}
              {[0, 1, 2, 3].flatMap((n) => row.map((review) => <Tag key={`${n}-${review.task}`} review={review} copy={n > 0} />))}
            </ul>
          </div>
        ))}
      </div>
      <div className="frame mt-6">
        <button type="button" className="btn btn-ghost review-toggle gap-2" onClick={() => setPaused(!paused)}>
          {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
          {paused ? d.play : d.pause}
        </button>
      </div>
    </div>
  );
}
