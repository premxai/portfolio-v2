import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ExtLink, PageHeading } from "@/components/ui";
import { cn } from "@/lib/cn";
import { albumProjects, githubProjects, type Project } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Products, research systems and public repositories across agent infrastructure, search, data and applied ML.",
};

export default function ProjectsPage() {
  const total = albumProjects.length + githubProjects.length;
  return (
    <>
      <PageHeading
        rule={false}
        crumbs={[{ label: "Engineering portfolio" }]}
        title="Projects"
        lede="Products, research systems and public repositories across agent infrastructure, search, data and applied ML. Live where possible, with source for everything."
        aside={`${total} projects`}
      />
      <div className="container-page pb-20">
        <section aria-labelledby="products-title">
          <div className="flex items-end justify-between gap-4 border-b border-rule-strong pb-3">
            <h2 id="products-title" className="t-h2 font-medium tracking-[-0.015em]">
              Products &amp; research systems
            </h2>
            <p className="hidden font-mono text-[11px] text-muted sm:block">Live · Shipped · Research</p>
          </div>
          <div className="grid gap-x-8 gap-y-14 pt-8 sm:grid-cols-2 lg:grid-cols-3">
            {albumProjects.map((p, i) => (
              <AlbumCard key={p.slug} project={p} priority={i < 3} />
            ))}
          </div>
        </section>

        <section aria-labelledby="more-title" className="mt-24">
          <div className="flex items-end justify-between gap-4 border-b border-ink pb-3">
            <h2 id="more-title" className="t-h2 font-medium tracking-[-0.015em]">
              More builds &amp; public repositories
            </h2>
            <ExtLink href="https://github.com/premxai" className="hidden font-mono text-[11px] text-muted link-quiet sm:block">
              github.com/premxai
            </ExtLink>
          </div>
          <ul>
            {githubProjects.map((g) => {
              const href = g.href ?? g.repo!;
              const internal = !!g.href;
              return (
                <li key={g.title}>
                  <ExtLink
                    href={href}
                    className="group grid grid-cols-[48px_1fr_auto] items-center gap-x-5 gap-y-1 border-b border-rule py-4 md:grid-cols-[48px_220px_1fr_220px_24px] md:gap-x-6"
                  >
                    <span className="relative size-12 overflow-hidden rounded-md bg-forest-deep">
                      <Image src={g.thumb} alt="" fill sizes="48px" className="object-cover" />
                    </span>
                    <span className="text-[18px] leading-6 text-ink group-hover:text-forest">{g.title}</span>
                    <span className="col-start-2 col-span-2 text-[15px] leading-[22px] text-muted md:col-start-auto md:col-span-1">
                      {g.description}
                    </span>
                    <span className="hidden font-mono text-[11px] text-muted md:block">{g.tags}</span>
                    <span aria-hidden className="row-start-1 col-start-3 text-ink md:row-start-auto md:col-start-auto">
                      {internal ? <ArrowRight className="size-4" /> : <ArrowUpRight className="size-4" />}
                    </span>
                  </ExtLink>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </>
  );
}

function AlbumCard({ project: p, priority }: { project: Project; priority?: boolean }) {
  const caseHref = p.hasCaseStudy ? `/projects/${p.slug}` : undefined;
  const primary = caseHref ?? p.demo ?? p.repo;
  const titleId = `album-${p.slug}`;
  const proof = p.outcome?.split("|").map((s) => s.trim()).join(" · ");

  return (
    <article aria-labelledby={titleId} className="flex flex-col border-b border-rule pb-6">
      {primary ? (
        <ExtLink href={primary} tabIndex={-1} aria-hidden className="group block">
          <Cover src={p.album!} priority={priority} />
        </ExtLink>
      ) : (
        <Cover src={p.album!} priority={priority} />
      )}
      <div className="mt-3 flex items-center justify-between gap-3 font-mono text-[11px] text-muted">
        <span>
          <span aria-hidden className={cn("mr-1.5", p.badge?.mark === "○" ? "text-muted" : "text-forest")}>
            {p.badge?.mark}
          </span>
          {p.badge?.label}
        </span>
        <span>{p.area}</span>
      </div>
      <h3 id={titleId} className="mt-2 t-h3 font-medium tracking-[-0.015em]">
        {primary ? (
          <ExtLink href={primary} className="hover:text-forest transition-colors">
            {p.title}
          </ExtLink>
        ) : (
          p.title
        )}
      </h3>
      <p className="mt-2 text-[16px] leading-[25px] text-ink text-pretty">{p.cardTagline ?? p.tagline}</p>
      {proof && <p className="mt-3 font-mono text-[12px] leading-[18px] text-forest">{proof}</p>}
      <p className="mt-2 text-[13px] leading-5 text-muted">{p.stack.join(" · ")}</p>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[14px]">
        {caseHref && (
          <ExtLink href={caseHref} className="link-forest">
            Case study →
          </ExtLink>
        )}
        {p.demo && (
          <ExtLink href={p.demo} className={caseHref ? "link-quiet" : "link-forest"}>
            Live ↗
          </ExtLink>
        )}
        {p.cardLinks?.map((l) => (
          <ExtLink key={l.label} href={l.href} className="link-quiet">
            {l.label} ↗
          </ExtLink>
        ))}
        {p.repo && (
          <ExtLink href={p.repo} className={!caseHref && !p.demo ? "link-forest" : "link-quiet"}>
            GitHub ↗
          </ExtLink>
        )}
      </div>
    </article>
  );
}

function Cover({ src, priority }: { src: string; priority?: boolean }) {
  return (
    <div className="print aspect-[16/9] w-full rounded-lg">
      <Image
        src={src}
        alt=""
        fill
        priority={priority}
        sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
        className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
      />
    </div>
  );
}
