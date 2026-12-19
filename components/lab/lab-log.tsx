"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { artifactHref, type Artifact, type Kind } from "@/data/lab";
import { ExtLink, toneText } from "@/components/ui";

type Filter = "all" | Kind;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "environment", label: "Environments" },
  { id: "run", label: "Post-training" },
  { id: "evaluation", label: "Evaluations" },
];

const kindMark: Record<Kind, string> = {
  environment: "■",
  run: "○",
  evaluation: "●",
};

/** Artifact log table with a kind filter. Rows link to the detail page or the evidence. */
export function LabLog({ items }: { items: Artifact[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const rows = filter === "all" ? items : items.filter((a) => a.kind === filter);

  return (
    <section aria-labelledby="log-title">
      <div className="flex flex-col gap-4 border-b border-ink pb-3 md:flex-row md:items-end md:justify-between">
        <h2 id="log-title" className="t-h2 font-medium tracking-[-0.015em]">
          Artifact log
        </h2>
        <div role="group" aria-label="Filter by kind" className="flex flex-wrap gap-x-5 gap-y-1 text-[14px]">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={cn(
                "underline-offset-[5px] link-quiet",
                filter === f.id ? "text-ink underline decoration-1" : "text-muted",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <table className="w-full border-collapse text-left">
        <caption className="sr-only">Research artifacts, newest first</caption>
        <thead className="max-md:sr-only">
          <tr className="border-b border-rule">
            <th scope="col" className="eyebrow w-[140px] py-3 font-normal">Date</th>
            <th scope="col" className="eyebrow w-[160px] py-3 font-normal">Kind</th>
            <th scope="col" className="eyebrow py-3 font-normal">Artifact</th>
            <th scope="col" className="eyebrow w-[300px] py-3 font-normal">Headline result</th>
            <th scope="col" className="w-8 py-3"><span className="sr-only">Open</span></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((a) => {
            const href = artifactHref(a);
            return (
              <tr
                key={a.kind + a.slug}
                className="group border-b border-rule align-top max-md:flex max-md:flex-col max-md:gap-1 max-md:py-4"
              >
                <td className="py-5 font-mono text-[12px] leading-5 text-muted max-md:py-0">{a.dateLabel}</td>
                <td className="py-5 text-[14px] leading-5 text-ink max-md:py-0">
                  <span aria-hidden className="mr-2 text-[9px] text-forest">{kindMark[a.kind]}</span>
                  {a.log.kindLabel}
                </td>
                <td className="py-5 pr-8 max-md:py-1 max-md:pr-0">
                  {href ? (
                    <ExtLink href={href} className="text-[18px] leading-6 text-ink group-hover:text-forest">
                      {a.log.title}
                    </ExtLink>
                  ) : (
                    <span className="text-[18px] leading-6 text-ink">{a.log.title}</span>
                  )}
                  <p className="mt-1 max-w-[560px] text-[15px] leading-[22px] text-muted">{a.log.summary}</p>
                </td>
                <td
                  className={cn(
                    "py-5 font-mono text-[13px] leading-5 max-md:py-0",
                    a.log.tone ? toneText[a.log.tone] : "text-ink",
                  )}
                >
                  {a.log.headline}
                </td>
                <td className="py-5 text-right max-md:hidden">
                  {href && <ArrowRight aria-hidden className="ml-auto size-4 text-ink transition-transform group-hover:translate-x-0.5" />}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}
