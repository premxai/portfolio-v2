import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BarChart3, Box, BrainCircuit } from "lucide-react";
import { labSections } from "@/data/lab";

const icons = { box: Box, brain: BrainCircuit, chart: BarChart3 } as const;

/** The three album cards that open the Lab: Environments, Post-training, Evaluations. */
export function SectionCards() {
  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {labSections.map((s) => {
        const Icon = icons[s.icon];
        return (
          <li key={s.href}>
            <Link
              href={s.href}
              className="group flex h-full flex-col overflow-hidden border border-rule-strong bg-card transition-colors hover:border-cobalt"
            >
              <div className="relative aspect-[1000/380] overflow-hidden bg-paper">
                <Image
                  src={s.cover}
                  alt=""
                  fill
                  loading="eager"
                  sizes="(min-width: 768px) 420px, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-rule-strong px-5 py-4">
                <div className="min-w-0">
                  <p className="flex items-center gap-2 font-display text-[20px] leading-7 text-ink">
                    <Icon aria-hidden className="size-[18px] text-cobalt" strokeWidth={1.6} />
                    {s.title}
                  </p>
                  <p className="mt-1 text-[14px] leading-5 text-muted">{s.description}</p>
                </div>
                <span
                  aria-hidden
                  className="grid size-8 shrink-0 place-items-center border border-cobalt text-cobalt transition-colors group-hover:bg-cobalt group-hover:text-card"
                >
                  <ArrowRight className="size-3.5" />
                </span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
