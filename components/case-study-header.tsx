import Image from "next/image";
import { ProjectThumb } from "@/components/project-thumb";
import { Breadcrumb, ExtLink } from "@/components/ui";
import { projects } from "@/data/projects";

/**
 * Case-study header: breadcrumb, title and tagline beside the project's album
 * cover, then a metadata strip and the product hero (image or video).
 */
export function CaseStudyHeader({
  label,
  title,
  tagline,
  period,
  role,
  repo,
  demo,
  slug,
}: {
  label: string;
  title: string;
  tagline: string;
  period: string;
  role: string;
  repo?: string;
  demo?: string;
  slug?: string;
}) {
  const project = slug ? projects.find((p) => p.slug === slug) : undefined;
  const area = label.replace(/^\/\/\s*case study\s*·?\s*/i, "").trim();

  return (
    <header className="container-page">
      <div
        className={
          project?.album
            ? "grid gap-10 pt-12 pb-10 md:grid-cols-[1fr_380px] md:items-end md:pt-14 lg:grid-cols-[1fr_440px]"
            : "grid gap-10 pt-12 pb-10 md:pt-14"
        }
      >
        <div className="flex flex-col gap-4">
          <Breadcrumb
            items={[
              { label: "Projects", href: "/projects" },
              { label: project?.title ?? "Case study" },
            ]}
          />
          {area && <p className="eyebrow text-forest">Case study · {area}</p>}
          <h1 className="t-h1 font-medium tracking-[-0.025em] text-ink text-balance">
            {title}
          </h1>
          <p className="max-w-[640px] t-lede text-muted text-pretty">
            {tagline}
          </p>
        </div>
        {project?.album && (
          <div className="print aspect-[16/10] w-full">
            <Image
              src={project.album}
              alt={`${project.title} album cover`}
              fill
              priority
              sizes="(min-width: 1024px) 440px, (min-width: 768px) 380px, 100vw"
              className="object-cover"
            />
          </div>
        )}
      </div>

      <dl className="grid grid-cols-2 border-t border-ink border-b border-b-rule md:grid-cols-4">
        <Meta term="Period" value={period} />
        <Meta term="Role" value={role} />
        <Meta term="Stack" value={project?.stack.slice(0, 3).join(" · ") ?? "—"} />
        <Meta
          term="Links"
          value={
            <span className="flex flex-wrap gap-x-4 gap-y-1">
              {demo && (
                <ExtLink href={demo} className="link-forest">
                  Live ↗
                </ExtLink>
              )}
              {repo && (
                <ExtLink href={repo} className="link-forest">
                  Source ↗
                </ExtLink>
              )}
              {!demo && !repo && <span className="text-muted">Private</span>}
            </span>
          }
        />
      </dl>

      {project && (project.hero || project.heroVideo) && (
        <div className="mx-auto mt-10 max-w-[1024px] [&>div]:rounded-xl [&>div]:border-rule">
          <ProjectThumb project={project} size="hero" />
        </div>
      )}
    </header>
  );
}

function Meta({ term, value }: { term: string; value: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5 py-4 pr-4">
      <dt className="eyebrow">{term}</dt>
      <dd className="text-[16px] leading-[22px] text-ink">{value}</dd>
    </div>
  );
}
