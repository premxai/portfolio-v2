import Image from "next/image";
import { cn } from "@/lib/cn";
import { sectionPath, type Artifact } from "@/data/lab";
import { ExtLink, PageHeading, RowList, toneText } from "@/components/ui";
import { Blocks } from "@/components/lab/blocks";

const sectionName = { environment: "Environments", run: "Post-training", evaluation: "Evaluations" } as const;

export function ArtifactDetail({ artifact, crumb }: { artifact: Artifact; crumb: string }) {
  const d = artifact.detail!;
  return (
    <article>
      <PageHeading
        rule={false}
        crumbs={[
          { label: "Lab", href: "/lab" },
          { label: sectionName[artifact.kind], href: sectionPath[artifact.kind] },
          { label: crumb },
        ]}
        title={artifact.title}
        lede={d.lede}
        aside={<span className={d.versionTone ? toneText[d.versionTone] : undefined}>{d.version}</span>}
      />

      <div className="container-page">
        <div className="print aspect-[1296/400] w-full max-md:aspect-[16/9]">
          <Image
            src={artifact.cover}
            alt={artifact.coverAlt}
            fill
            priority
            sizes="(min-width: 1440px) 1296px, 100vw"
            className="object-cover"
          />
        </div>

        <dl className="mt-6 grid grid-cols-2 border-t border-ink border-b border-b-rule md:grid-cols-5">
          {d.strip.map((f) => (
            <div key={f.label} className="flex flex-col gap-1.5 py-4 pr-4">
              <dt className="eyebrow">{f.label}</dt>
              <dd className={cn("text-[16px] leading-[22px]", f.tone ? toneText[f.tone] : "text-ink")}>
                {f.links ? (
                  <span className="flex flex-wrap gap-x-4 gap-y-1">
                    {f.links.map((l) => (
                      <ExtLink key={l.label} href={l.href} className="link-forest">
                        {l.label}
                      </ExtLink>
                    ))}
                  </span>
                ) : f.href ? (
                  <ExtLink href={f.href} className="link-forest">
                    {f.value}
                  </ExtLink>
                ) : (
                  f.value
                )}
              </dd>
            </div>
          ))}
        </dl>

        <div className="flex gap-16 py-12 md:py-16 lg:gap-[120px]">
          <nav aria-label="On this page" className="hidden w-[220px] shrink-0 lg:block">
            <div className="sticky top-8 flex flex-col">
              <p className="eyebrow border-b border-ink pb-3">On this page</p>
              {d.sections.map((s) => (
                <a key={s.id} href={`#${s.id}`} className="border-b border-rule py-3 text-[16px] leading-5 text-ink link-quiet">
                  {s.title}
                </a>
              ))}
              <a href="#related" className="border-b border-rule py-3 text-[16px] leading-5 text-ink link-quiet">
                Related artifacts
              </a>
            </div>
          </nav>

          <div className="flex min-w-0 max-w-[720px] flex-1 flex-col gap-12">
            {d.sections.map((s) => (
              <section key={s.id} id={s.id} className="flex scroll-mt-8 flex-col gap-5">
                <h2 className="t-h2 font-medium tracking-[-0.015em] text-ink">
                  {s.title}
                </h2>
                <Blocks blocks={s.blocks} />
              </section>
            ))}
            <section id="related" className="scroll-mt-8 pt-2">
              <RowList title="Related artifacts" rows={d.related} />
            </section>
          </div>
        </div>
      </div>
    </article>
  );
}
