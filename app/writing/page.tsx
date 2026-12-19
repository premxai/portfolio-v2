import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ExtLink, PageHeading } from "@/components/ui";
import { articles } from "@/data/articles";
import { lcaPaper } from "@/data/papers";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Research papers and long-form technical posts on the environments, training runs and evaluations in the Lab.",
};

export default function WritingPage() {
  const p = lcaPaper;
  return (
    <>
      <PageHeading
        rule={false}
        crumbs={[{ label: "Research papers & technical blog" }]}
        title="Writing"
        lede="Research papers, and long-form technical posts on the environments, training runs and evaluations in the Lab."
        aside={`${articles.length + 1} pieces`}
      />

      <div className="container-page pb-20">
        <section aria-labelledby="papers-title">
          <div className="flex items-end justify-between gap-4 border-b border-rule-strong pb-3">
            <h2 id="papers-title" className="t-h2 font-medium tracking-[-0.015em]">
              Research papers
            </h2>
            <p className="hidden font-mono text-[11px] uppercase tracking-[0.06em] text-muted sm:block">1 preprint · arXiv</p>
          </div>

          <article aria-labelledby="lca-title" className="grid gap-10 pt-10 md:grid-cols-[minmax(0,560px)_1fr] md:items-center">
            <Link href={`/writing/${p.slug}`} tabIndex={-1} aria-hidden className="group block">
              <div className="print aspect-[16/10] w-full">
                <Image
                  src={p.cover}
                  alt=""
                  fill
                  priority
                  sizes="(min-width: 768px) 560px, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.015]"
                />
              </div>
            </Link>
            <div className="flex flex-col">
              <div className="flex items-center justify-between gap-4">
                <p className="eyebrow">Preprint · cs.CV · Jan 2026</p>
                <span className="font-mono text-[11px] text-forest">● arXiv {p.arxivId}</span>
              </div>
              <h3 id="lca-title" className="mt-4 t-feature font-medium tracking-[-0.02em] text-balance">
                <Link href={`/writing/${p.slug}`} className="hover:text-forest transition-colors">
                  {p.title}
                </Link>
              </h3>
              <p className="mt-3 text-[15px] leading-[22px] font-medium text-ink">{p.authors.join(", ")}</p>
              <p className="mt-4 text-[16px] leading-[25px] text-muted text-pretty">{p.summary}</p>
              <dl className="mt-5 grid grid-cols-3 gap-4 border-y border-rule py-3">
                {p.results.map((r) => (
                  <div key={r.label}>
                    <dt className="eyebrow text-[10px]">{r.label}</dt>
                    <dd className="mt-1 text-[15px] leading-[21px] text-ink">{r.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link href={`/writing/${p.slug}`} className="btn-primary h-10 px-4 text-[15px]">
                  Read paper page <ArrowRight aria-hidden className="size-4" />
                </Link>
                <ExtLink href={p.pdf} className="btn-outline h-10 px-4 text-[15px]">
                  PDF <ArrowUpRight aria-hidden className="size-3.5" />
                </ExtLink>
                <ExtLink href={p.arxiv} className="btn-outline h-10 px-4 text-[15px]">
                  arXiv <ArrowUpRight aria-hidden className="size-3.5" />
                </ExtLink>
                <Link href={`/writing/${p.slug}#citation`} className="btn-quiet h-10 px-4">
                  Cite · BibTeX
                </Link>
              </div>
            </div>
          </article>
        </section>

        <section aria-labelledby="blog-title" className="mt-24">
          <div className="border-b border-ink pb-3">
            <h2 id="blog-title" className="t-h2 font-medium tracking-[-0.015em]">
              Technical blog
            </h2>
          </div>
          <div className="grid gap-x-8 gap-y-14 pt-8 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => {
              const href = a.href ?? `/writing/${a.slug}`;
              return (
                <article key={a.slug} aria-labelledby={`post-${a.slug}`} className="flex flex-col">
                  <ExtLink href={href} tabIndex={-1} aria-hidden className="group block">
                    <div className="print aspect-[16/10] w-full">
                      <Image
                        src={a.cover}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                  </ExtLink>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <p className="eyebrow">{a.eyebrow}</p>
                    <span className={`font-mono text-[11px] ${a.tag.tone === "forest" ? "text-forest" : "text-muted"}`}>
                      {a.tag.label}
                    </span>
                  </div>
                  <h3 id={`post-${a.slug}`} className="mt-3 t-h4 font-medium tracking-[-0.015em] text-balance">
                    <ExtLink href={href} className="hover:text-forest transition-colors">
                      {a.title}
                    </ExtLink>
                  </h3>
                  <p className="mt-3 text-[16px] leading-[25px] text-muted text-pretty">{a.tagline}</p>
                  <ExtLink href={href} className="mt-4 self-start text-[15px] link-forest">
                    {a.cta}
                  </ExtLink>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
