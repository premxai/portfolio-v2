import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { experience } from "@/data/experience";
import { certifications } from "@/data/certifications";
import { lcaPaper } from "@/data/papers";
import { site } from "@/data/site";
import { ExtLink } from "@/components/ui";

/** Experience as a semantic table: dates, location, role, measured outcome. */
export function ExperienceTable({ headingLevel = 2 }: { headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as "h2" | "h3";
  return (
    <section id="experience" aria-labelledby="experience-title" className="scroll-mt-8">
      <H id="experience-title" className="border-b border-ink pb-3 t-h2 font-medium tracking-[-0.015em]">
        Experience
      </H>
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">Work experience, most recent first</caption>
        <thead className="max-md:sr-only">
          <tr className="border-b border-rule">
            <th scope="col" className="eyebrow w-[180px] py-3 font-normal">Dates</th>
            <th scope="col" className="eyebrow w-[180px] py-3 font-normal">Location</th>
            <th scope="col" className="eyebrow py-3 font-normal">Role</th>
            <th scope="col" className="eyebrow w-[220px] py-3 font-normal">Measured outcome</th>
            <th scope="col" className="w-8 py-3"><span className="sr-only">Details</span></th>
          </tr>
        </thead>
        <tbody>
          {experience.map((e) => (
            <tr key={e.slug} className="group border-b border-rule align-top max-md:flex max-md:flex-col max-md:gap-1 max-md:py-4">
              <td className="py-5 font-mono text-[12px] leading-6 text-muted max-md:py-0">
                {e.start} – {e.end}
              </td>
              <td className="py-5 text-[14px] leading-6 text-ink max-md:py-0">
                <span aria-hidden className="mr-2 text-[9px] text-forest">●</span>
                {e.location}
              </td>
              <td className="py-5 pr-8 max-md:py-1 max-md:pr-0">
                <Link href={`/experience/${e.slug}`} className="text-[18px] leading-6 text-ink group-hover:text-forest">
                  {e.role} · {e.company}
                </Link>
                <p className="mt-1 max-w-[560px] text-[15px] leading-[22px] text-muted">{e.summary}</p>
              </td>
              <td className="py-5 font-mono text-[13px] leading-5 text-ink max-md:py-0 md:pt-[22px]">{e.outcome}</td>
              <td className="py-5 text-right max-md:hidden md:pt-[22px]">
                <ArrowRight aria-hidden className="ml-auto size-4 transition-transform group-hover:translate-x-0.5" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

/** Short experience list for About: one line per role, with the full table on /resume. */
export function ExperienceBrief() {
  return (
    <section aria-labelledby="path-title">
      <div className="flex items-end justify-between gap-4 border-b border-ink pb-3">
        <h2 id="path-title" className="eyebrow">Experience</h2>
        <Link href="/resume#experience" className="link-forest text-[14px]">
          Full résumé →
        </Link>
      </div>
      <ul>
        {experience.map((e) => (
          <li key={e.slug} className="border-b border-rule">
            <Link
              href={`/experience/${e.slug}`}
              className="group grid gap-x-6 gap-y-0.5 py-3.5 sm:grid-cols-[170px_1fr_auto] sm:items-baseline"
            >
              <span className="font-mono text-[12px] text-muted">
                {e.start} – {e.end}
              </span>
              <span className="text-[17px] leading-6 text-ink group-hover:text-forest">
                {e.role} <span className="text-muted">· {e.company}</span>
              </span>
              <span className="text-[14px] text-muted max-sm:hidden">{e.location}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Education · Publication & certification · Contact, as three columns. */
export function Credentials() {
  return (
    <div className="grid gap-12 md:grid-cols-3 md:gap-8">
      <section aria-labelledby="edu-title">
        <h2 id="edu-title" className="eyebrow border-b border-ink pb-3">Education</h2>
        <dl className="mt-4 flex flex-col gap-4">
          <div>
            <dt className="text-[18px] leading-6 text-ink">M.S. Artificial Intelligence</dt>
            <dd className="mt-0.5 text-[14px] text-muted">Rochester Institute of Technology · 2024 – 2026</dd>
          </div>
          <div>
            <dt className="text-[18px] leading-6 text-ink">B.Tech. Computer Science</dt>
            <dd className="mt-0.5 text-[14px] text-muted">National Institute of Technology Silchar · 2020 – 2024</dd>
          </div>
        </dl>
      </section>
      <section aria-labelledby="pub-title">
        <h2 id="pub-title" className="eyebrow border-b border-ink pb-3">Publication &amp; certification</h2>
        <dl className="mt-4 flex flex-col gap-4">
          <div>
            <dt className="text-[18px] leading-6">
              <Link href={`/writing/${lcaPaper.slug}`} className="text-ink hover:text-forest">
                {lcaPaper.title}
              </Link>
            </dt>
            <dd className="mt-0.5 text-[14px] text-muted">Preprint · arXiv {lcaPaper.arxivId}</dd>
          </div>
          {certifications.map((c) => (
            <div key={c.title}>
              <dt className="text-[18px] leading-6">
                {c.href ? (
                  <ExtLink href={c.href} className="text-ink hover:text-forest">
                    {c.title}
                  </ExtLink>
                ) : (
                  c.title
                )}
              </dt>
              <dd className="mt-0.5 text-[14px] text-muted">{c.issuer}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section aria-labelledby="contact-title" id="contact">
        <h2 id="contact-title" className="eyebrow border-b border-ink pb-3">Contact</h2>
        <p className="mt-4 text-[16px] leading-[25px] text-ink">
          Open to AI/ML engineering roles, research collaborations, and the occasional weird side project. Email is
          the fastest way to reach me.
        </p>
        <a href={`mailto:${site.email}`} className="btn-primary mt-4 h-10 px-4 text-[15px]">
          {site.email}
        </a>
      </section>
    </div>
  );
}
