import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HeroStack } from "@/components/hero-stack";
import { SectionCards } from "@/components/lab/section-cards";

export default function HomePage() {
  return (
    <div className="container-page">
      <section className="grid items-center gap-8 border-b border-rule py-10 md:grid-cols-[1.2fr_1fr] md:py-8">
        <div className="flex flex-col">
          <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
            Prem Kanaparthi · Independent AI research
            <span aria-hidden className="hidden h-px w-10 bg-rule-strong sm:block" />
          </p>
          <h1 className="mt-5 t-display font-normal tracking-[-0.03em] text-ink text-balance">
            RL environments, verifiable evals, and{" "}
            <em className="text-forest">post‑training systems.</em>
          </h1>
          <div className="mt-8 flex flex-wrap gap-3">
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

      <section aria-label="Lab sections" className="py-10">
        <SectionCards />
      </section>
    </div>
  );
}
