import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Breadcrumb } from "@/components/ui";
import { Prose } from "@/components/prose";
import { experience } from "@/data/experience";

type ExperiencePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return experience.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ExperiencePageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = experience.find((entry) => entry.slug === slug);

  if (!item) return {};

  return {
    title: `${item.role} at ${item.company}`,
    description: item.blurb,
  };
}

export default async function ExperiencePage({ params }: ExperiencePageProps) {
  const { slug } = await params;
  const item = experience.find((entry) => entry.slug === slug);

  if (!item) notFound();

  return (
    <article>
      <header className="container-page">
        <div className="mx-auto flex max-w-[880px] flex-col gap-5 pt-12 md:pt-14">
          <Breadcrumb items={[{ label: "About", href: "/about#experience" }, { label: "Experience" }, { label: item.company }]} />
          <h1 className="t-h1 font-medium tracking-[-0.025em] text-balance">
            {item.role}
          </h1>
          <p className="t-lede text-muted text-pretty">{item.blurb}</p>
          <dl className="mt-2 grid grid-cols-2 border-t border-ink border-b border-b-rule md:grid-cols-4">
            <Meta term="Organization" value={item.company} />
            <Meta term="Period" value={`${item.start} – ${item.end}`} />
            <Meta term="Location" value={item.location} />
            <Meta term="Outcome" value={item.outcome} />
          </dl>
        </div>
      </header>

      <Prose>
        <h2>What I worked on</h2>
        <ul>
          {item.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>

        <h2>Technical context</h2>
        <p className="font-mono text-sm text-muted">
          {item.stack.join(" · ")}
        </p>

        {item.relatedHref && item.relatedLabel && (
          <p>
            <Link href={item.relatedHref} className="inline-flex items-center gap-1.5">
              {item.relatedLabel} <ArrowRight className="size-4" aria-hidden />
            </Link>
          </p>
        )}
      </Prose>
    </article>
  );
}

function Meta({ term, value }: { term: string; value: string }) {
  return (
    <div className="flex flex-col gap-1.5 py-4 pr-4">
      <dt className="eyebrow">{term}</dt>
      <dd className="text-[16px] leading-[22px] text-ink">{value}</dd>
    </div>
  );
}
