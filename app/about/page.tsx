import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Breadcrumb } from "@/components/ui";
import { Credentials, ExperienceTable } from "@/components/profile";
import { environments, evaluations, runs } from "@/data/lab";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Prem Babu Kanaparthi: AI/ML engineer working on RL environments, post-training and verifiable evaluation.",
};

const now = [
  "Post-training a Qwen model for C++ against compile-and-test verifiers.",
  "Re-running the Pokémon policy eval so its numbers can lose the “verifying” tag.",
  "Turning the 59.4 and AutoFab READMEs into full lab reports.",
];

const principles = [
  ["Freeze the split first", "Held-out tasks are locked before any learning starts, and never used to tune."],
  ["Grade with code", "Simulators, truth tables and tests over model judges, wherever the task allows it."],
  ["Publish the failures", "Reverted changes, noisy gaps and disagreeing metrics sit next to the headline number."],
];

const areas = [
  {
    title: "Environments",
    body: "Locked simulators and task worlds with verifiers written in code: grids, chips, towns and games.",
    href: "/lab/environments",
    count: `${environments.length} environments`,
  },
  {
    title: "Post-training",
    body: "SFT, RL from verifiable rewards, and harness-level learning on frozen models.",
    href: "/lab/post-training",
    count: `${runs.length} runs`,
  },
  {
    title: "Evaluations",
    body: "Held-out suites frozen before learning, with honest failure modes. Plus the 500-case production eval gates I ran in industry.",
    href: "/lab/evaluations",
    count: `${evaluations.length} suites`,
  },
];

export default function AboutPage() {
  return (
    <div className="container-page pb-20">
      <section className="grid gap-10 border-b border-rule-strong pt-12 pb-12 md:grid-cols-[1fr_1fr] md:items-center md:pt-14 lg:gap-16">
        <div className="flex flex-col">
          <Breadcrumb items={[{ label: "About · Prem Babu Kanaparthi" }]} />
          <h1 className="mt-5 t-h1 font-normal tracking-[-0.025em] text-balance">
            I build the worlds models learn in, and the <em className="text-forest">tests that keep them honest.</em>
          </h1>
          <p className="mt-5 t-lede text-muted text-pretty">
            AI/ML engineer working on RL environments, post-training and verifiable evaluation. Before that:
            production LLM routing and eval gates in industry, and research on emergent emotion in agent towns at
            RIT. {site.ethos}
          </p>
          <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-rule py-3">
            <div>
              <dt className="eyebrow text-[10px]">Based in</dt>
              <dd className="mt-1 text-[15px] text-ink">United States</dd>
            </div>
            <div>
              <dt className="eyebrow text-[10px]">Education</dt>
              <dd className="mt-1 text-[15px] text-ink">M.S. AI, RIT · B.Tech. CS, NIT Silchar</dd>
            </div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`mailto:${site.email}`} className="btn-primary">
              Email me <ArrowUpRight aria-hidden className="size-4" />
            </a>
            <Link href="/resume" className="btn-outline">
              Résumé <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>
        <div className="print aspect-[1376/768] w-full">
          <Image
            src="/images/about/workbench.webp"
            alt="Stippled print of a workbench with a lamp, a notebook, a small grid map, a chip and a town model"
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="grid gap-10 py-14 md:grid-cols-[1fr_1.3fr] lg:gap-16">
        <div className="rounded-xl bg-forest-deep p-7 text-card">
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.06em] text-forest-soft">
            <h2>Now</h2>
            <span>Updated Dec 2026</span>
          </div>
          <ol className="mt-5 flex flex-col gap-4">
            {now.map((n, i) => (
              <li key={n} className="flex gap-4">
                <span className="font-mono text-[12px] leading-6 text-forest-soft">0{i + 1}</span>
                <span className="text-[17px] leading-[25px] font-medium">{n}</span>
              </li>
            ))}
          </ol>
        </div>
        <div id="how-i-work" className="scroll-mt-8">
          <h2 className="eyebrow border-b border-ink pb-3">How I work</h2>
          <dl>
            {principles.map(([k, v]) => (
              <div key={k} className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[200px_1fr] sm:gap-6">
                <dt className="text-[18px] leading-6 text-ink">{k}</dt>
                <dd className="text-[15px] leading-[22px] text-muted">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="areas-title" className="pb-16">
        <h2 id="areas-title" className="eyebrow border-b border-ink pb-3">What I work on</h2>
        <div className="grid gap-10 pt-6 md:grid-cols-3 md:gap-8">
          {areas.map((a) => (
            <div key={a.title}>
              <h3 className="t-h4 font-medium">{a.title}</h3>
              <p className="mt-2 text-[16px] leading-[25px] text-muted">{a.body}</p>
              <Link href={a.href} className="mt-3 inline-block text-[14px] link-forest">
                {a.count} →
              </Link>
            </div>
          ))}
        </div>
      </section>

      <div className="pb-16">
        <ExperienceTable />
      </div>
      <Credentials />
    </div>
  );
}
