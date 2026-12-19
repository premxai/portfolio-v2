import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumb, ExtLink, RowList } from "@/components/ui";
import { Blocks } from "@/components/lab/blocks";
import { CopyButton } from "@/components/copy-button";
import { lcaPaper as p } from "@/data/papers";

export const metadata: Metadata = {
  title: p.title,
  description: p.summary,
};

const toc = [
  { id: "summary", label: "Summary" },
  { id: "compares", label: "What it compares" },
  { id: "citation", label: "Citation" },
  { id: "related", label: "Related" },
];

export default function PaperPage() {
  return (
    <article>
      <header className="container-page">
        <div className="flex flex-col gap-6 pt-10 pb-7 md:flex-row md:items-end md:justify-between md:pt-14">
          <div className="flex max-w-[820px] flex-col gap-4">
            <Breadcrumb items={[{ label: "Writing", href: "/writing" }, { label: "Research paper" }, { label: "cs.CV" }]} />
            <h1 className="t-h1 font-medium tracking-[-0.025em] text-balance">
              {p.title}
            </h1>
            <p className="text-[18px] leading-[28px] text-muted">{p.authors.join("  ·  ")}</p>
            <div className="mt-2 flex flex-wrap gap-2.5">
              <ExtLink href={p.pdf} className="btn-primary h-10 px-4 text-[15px]">
                Download PDF <ArrowUpRight aria-hidden className="size-4" />
              </ExtLink>
              <ExtLink href={p.arxiv} className="btn-outline h-10 px-4 text-[15px]">
                arXiv <ArrowUpRight aria-hidden className="size-3.5" />
              </ExtLink>
              <ExtLink href={p.doiHref} className="btn-outline h-10 px-4 text-[15px]">
                DOI <ArrowUpRight aria-hidden className="size-3.5" />
              </ExtLink>
              <a href="#citation" className="btn-quiet h-10 px-4">
                Cite · BibTeX
              </a>
            </div>
          </div>
          <p className="shrink-0 font-mono text-[12px] text-muted">
            arXiv {p.arxivId} · {p.version}
          </p>
        </div>
      </header>

      <div className="container-page">
        <div className="print aspect-[1296/380] w-full max-md:aspect-[16/9]">
          <Image src={p.cover} alt="Stippled print of a row of channel filters on a test bench" fill priority sizes="(min-width: 1440px) 1296px, 100vw" className="object-cover" />
        </div>
        <dl className="mt-6 grid grid-cols-2 border-t border-ink border-b border-b-rule md:grid-cols-5">
          {p.strip.map((f) => (
            <div key={f.label} className="flex flex-col gap-1.5 py-4 pr-4">
              <dt className="eyebrow">{f.label}</dt>
              <dd className="text-[16px] leading-[22px] text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>

        <div className="flex gap-16 py-12 md:py-16 lg:gap-[120px]">
          <nav aria-label="On this page" className="hidden w-[220px] shrink-0 lg:block">
            <div className="sticky top-8 flex flex-col">
              <p className="eyebrow border-b border-ink pb-3">On this page</p>
              {toc.map((t) => (
                <a key={t.id} href={`#${t.id}`} className="border-b border-rule py-3 text-[16px] leading-5 text-ink link-quiet">
                  {t.label}
                </a>
              ))}
            </div>
          </nav>

          <div className="flex min-w-0 max-w-[720px] flex-1 flex-col gap-12">
            <section id="summary" className="flex scroll-mt-8 flex-col gap-5">
              <h2 className="t-h2 font-medium tracking-[-0.015em]">Summary</h2>
              <p className="t-body">
                Channel attention improves CNNs, but its cost matters on small devices. This paper compares existing
                channel-attention modules with a lighter design on two standard backbones.
              </p>
              <p className="t-body">
                Each module is measured on accuracy, FLOPs, parameter count and GPU latency, so the trade-off is visible
                rather than assumed. The full abstract is on{" "}
                <ExtLink href={p.arxiv} className="link-forest">
                  arXiv
                </ExtLink>
                .
              </p>
            </section>

            <section id="compares" className="flex scroll-mt-8 flex-col gap-5">
              <h2 className="t-h2 font-medium tracking-[-0.015em]">What it compares</h2>
              <p className="t-body">Three attention modules, the same backbones, the same dataset.</p>
              <Blocks
                blocks={[
                  {
                    type: "schema",
                    rows: [
                      ["baseline", "Squeeze-and-Excitation (SE)"],
                      ["baseline", "Efficient Channel Attention (ECA)"],
                      ["proposed", "Lite Channel Attention (LCA): adaptive 1D convolutions with grouped operations"],
                      ["measured", "Top-1 accuracy · FLOPs · parameters · GPU latency"],
                    ],
                  },
                  {
                    type: "callout",
                    tone: "forest",
                    label: "Key result",
                    text: "LCA reaches 94.68% (ResNet-18) and 93.10% (MobileNetV2) top-1 on CIFAR-10, and matches ECA in parameter efficiency.",
                  },
                ]}
              />
            </section>

            <section id="citation" className="flex scroll-mt-8 flex-col gap-5">
              <h2 className="t-h2 font-medium tracking-[-0.015em]">Citation</h2>
              <p className="t-body">
                Please cite the arXiv preprint. The DOI is{" "}
                <ExtLink href={p.doiHref} className="link-forest">
                  {p.doi}
                </ExtLink>
                .
              </p>
              <div className="overflow-hidden rounded-lg border border-rule bg-card">
                <div className="flex items-center justify-between border-b border-rule bg-surface px-4 py-2.5">
                  <span className="font-mono text-[11px] text-muted">BibTeX · arXiv {p.arxivId}</span>
                  <CopyButton text={p.bibtex} />
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-[21px] text-ink">
                  <code>{p.bibtex}</code>
                </pre>
              </div>
            </section>

            <section id="related" className="scroll-mt-8">
              <RowList
                title="Related"
                rows={[
                  { label: "arXiv", title: "Abstract page and PDF", href: p.arxiv },
                  { label: "Essay", title: "Transformer from Scratch", href: "/writing/transformer-from-scratch" },
                  { label: "Lab", title: "Evaluations: held-out suites and benchmarks", href: "/lab/evaluations" },
                ]}
              />
            </section>
          </div>
        </div>
      </div>
    </article>
  );
}
