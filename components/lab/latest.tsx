import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { artifactHref, labLog, type Kind } from "@/data/lab";
import { ExtLink, toneText } from "@/components/ui";

const kindMark: Record<Kind, string> = {
  environment: "■",
  run: "○",
  evaluation: "●",
};

/**
 * "Latest from the Lab" strip for the home page: the newest artifacts that have
 * something to open, each with its headline result. Reads from the same log as /lab,
 * so it updates whenever an artifact is added.
 */
export function LatestFromLab({ count = 4 }: { count?: number }) {
  const rows = labLog
    .map((a) => ({ a, href: artifactHref(a) }))
    .filter((r): r is { a: (typeof labLog)[number]; href: string } => Boolean(r.href))
    .slice(0, count);

  return (
    <section aria-labelledby="latest-title">
      <div className="flex items-end justify-between gap-4 border-b border-ink pb-3">
        <h2 id="latest-title" className="t-h3 font-medium tracking-[-0.01em] text-ink">
          Latest from the Lab
        </h2>
        <Link href="/lab" className="link-cobalt text-[14px]">
          Full log →
        </Link>
      </div>
      <ul>
        {rows.map(({ a, href }) => (
          <li key={a.kind + a.slug} className="border-b border-rule">
            <ExtLink
              href={href}
              className="group grid gap-x-6 gap-y-1 py-4 md:grid-cols-[88px_130px_1fr_minmax(0,300px)_16px] md:items-baseline"
            >
              <span className="font-mono text-[12px] text-muted">{a.dateLabel}</span>
              <span className="text-[14px] text-ink">
                <span aria-hidden className="mr-2 text-[9px] text-cobalt">
                  {kindMark[a.kind]}
                </span>
                {a.log.kindLabel}
              </span>
              <span className="text-[17px] leading-6 text-ink group-hover:text-cobalt">{a.log.title}</span>
              <span
                className={cn(
                  "font-mono text-[13px] leading-5",
                  a.log.tone ? toneText[a.log.tone] : "text-ink",
                )}
              >
                {a.log.headline}
              </span>
              <ArrowRight
                aria-hidden
                className="hidden size-4 text-ink transition-transform group-hover:translate-x-0.5 md:block"
              />
            </ExtLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
