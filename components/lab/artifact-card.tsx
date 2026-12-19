import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { artifactHref, type Artifact } from "@/data/lab";
import { ExtLink, StatusTag, toneText } from "@/components/ui";

/** Cover card for the Environments / Post-training / Evaluations grids. */
export function ArtifactCard({ artifact, priority }: { artifact: Artifact; priority?: boolean }) {
  const href = artifactHref(artifact);
  const titleId = `card-${artifact.kind}-${artifact.slug}`;

  const cover = (
    <div className="print aspect-[1376/768] w-full">
      <Image
        src={artifact.cover}
        alt={artifact.coverAlt}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 620px, 100vw"
        className="object-cover transition-transform duration-500 group-hover:scale-[1.015]"
      />
    </div>
  );

  return (
    <article aria-labelledby={titleId} className="group flex flex-col">
      {href ? (
        <ExtLink href={href} className="block" aria-hidden tabIndex={-1}>
          {cover}
        </ExtLink>
      ) : (
        cover
      )}
      <div className="mt-5 flex items-center justify-between gap-4">
        <p className="eyebrow">{artifact.meta}</p>
        <StatusTag {...artifact.status} />
      </div>
      <h2 id={titleId} className="mt-3 t-h3 font-medium tracking-[-0.015em] text-ink">
        {href ? (
          <ExtLink href={href} className="hover:text-forest transition-colors">
            {artifact.title}
          </ExtLink>
        ) : (
          artifact.title
        )}
      </h2>
      <p className="mt-3 text-[16px] leading-[25px] text-muted text-pretty">{artifact.summary}</p>
      <dl className="mt-5 grid grid-cols-3 gap-4 border-y border-rule py-3">
        {artifact.facts.map((f) => (
          <div key={f.label} className="min-w-0">
            <dt className="eyebrow text-[10px]">{f.label}</dt>
            <dd className={cn("mt-1 text-[15px] leading-[21px]", f.tone ? toneText[f.tone] : "text-ink")}>
              {f.value}
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px]">
        {href ? (
          <ExtLink href={href} className="link-forest">
            {artifact.readLabel} →
          </ExtLink>
        ) : (
          <span className="text-muted">{artifact.readLabel}</span>
        )}
        {artifact.links.map((l) => (
          <ExtLink key={l.label} href={l.href} className="text-ink link-quiet">
            {l.label}
          </ExtLink>
        ))}
      </div>
    </article>
  );
}

/** Grid wrapper with the 2-up layout from the design. */
export function ArtifactGrid({ items }: { items: Artifact[] }) {
  return (
    <div className="container-page">
      <div className="grid gap-x-10 gap-y-14 py-10 md:grid-cols-2 md:py-12">
        {items.map((a, i) => (
          <ArtifactCard key={a.slug} artifact={a} priority={i < 2} />
        ))}
      </div>
    </div>
  );
}

/** Dashed placeholder card: "the next run lands here", plus what every run must publish. */
export function OpenSlotCard() {
  return (
    <article aria-labelledby="open-slot-title" className="flex flex-col">
      <div className="grid aspect-[1376/768] w-full place-items-center rounded-xl border border-dashed border-rule-strong bg-surface">
        <div className="flex flex-col items-center gap-3 text-muted">
          <span aria-hidden className="text-[34px] font-light leading-none">+</span>
          <span className="eyebrow">Next run lands here</span>
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between gap-4">
        <p className="eyebrow">Run card template</p>
        <span className="font-mono text-[11px] text-muted">○ Open slot</span>
      </div>
      <h2 id="open-slot-title" className="mt-3 t-h3 font-medium tracking-[-0.015em] text-ink">
        What every run publishes
      </h2>
      <p className="mt-3 text-[16px] leading-[25px] text-muted text-pretty">
        Base model and revision, data provenance and size, compute, the frozen eval split, and baseline →
        tuned on that split. Runs without all five stay off this page.
      </p>
      <dl className="mt-5 grid grid-cols-3 gap-4 border-y border-rule py-3">
        {[
          ["Required", "Model · data · compute"],
          ["Eval", "Frozen split, named"],
          ["Result", "Baseline → tuned"],
        ].map(([k, v]) => (
          <div key={k}>
            <dt className="eyebrow text-[10px]">{k}</dt>
            <dd className="mt-1 text-[15px] leading-[21px] text-ink">{v}</dd>
          </div>
        ))}
      </dl>
      <Link href="/about#how-i-work" className="mt-4 self-start text-[15px] link-forest">
        How I work →
      </Link>
    </article>
  );
}
