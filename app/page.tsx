import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HeroStack } from "@/components/hero-stack";
import { SectionCards } from "@/components/lab/section-cards";
import { LatestFromLab } from "@/components/lab/latest";

export default function HomePage() {
  return (
    <>
      <div className="graph-paper border-b border-rule">
        <section className="container-page grid items-center gap-8 py-10 md:grid-cols-[1.25fr_1fr] md:py-8">
          <div className="flex flex-col">
            <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.08em] text-cobalt">
              Prem Kanaparthi · Independent AI research
              <span aria-hidden className="hidden h-px w-10 bg-cobalt sm:block" />
            </p>
            <h1 className="mt-5 t-display font-normal tracking-[-0.035em]">
              RL environments,{" "}
              <span aria-hidden className="hero-print max-sm:hidden">
                <Image src="/images/headline-print.webp" alt="" fill sizes="120px" className="object-cover" />
              </span>{" "}
              verifiable evals, and <span className="whitespace-nowrap">post-training</span> systems.
            </h1>
            <p className="mt-6 max-w-[35rem] t-lede leading-[1.75] text-ink">
              I’m Prem, an AI/ML engineer. I build locked simulators for agents, train models against
              code-graded checks, and publish <Circled>the failures</Circled> next to the headline number.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/lab" className="btn-primary">
                Explore the Lab <ArrowUpRight aria-hidden className="size-4" />
              </Link>
              <Link href="/projects" className="btn-outline">
                View Projects
              </Link>
            </div>
          </div>

          <HeroStack />
        </section>

        <section aria-label="Lab sections" className="container-page pt-4 pb-12">
          <SectionCards />
        </section>
      </div>

      <div className="container-page pt-14 pb-20">
        <LatestFromLab />
      </div>
    </>
  );
}

/** A hand-drawn marker circle. One per page at most. */
function Circled({ children }: { children: React.ReactNode }) {
  return (
    <span className="circled">
      {children}
      <svg viewBox="0 0 120 40" preserveAspectRatio="none" aria-hidden>
        <path
          d="M74 4.5 C 45 1, 8 5, 3.5 18 C 0 31, 32 37.5, 63 37 C 95 36.5, 118 30, 116.5 18.5 C 115 7, 82 2, 50 4.5 C 42 5.2, 36 6.4, 31 8"
        />
      </svg>
    </span>
  );
}
