"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BarChart3, Box, BrainCircuit, type LucideIcon } from "lucide-react";
import { labSections } from "@/data/lab";

/**
 * Home hero: one plane splits into the three layers of the Lab (Build, Train,
 * Evaluate), then each layer shows what it does on a loop.
 *
 * The art is three full-canvas transparent layers sliced from one drawing, so
 * every layer shares the same 992 × 1056 coordinate space and the overlays
 * below are written in those source pixels.
 */

type LayerId = "build" | "train" | "evaluate";

type Layer = {
  id: LayerId;
  label: string;
  Icon: LucideIcon;
  href: string;
  description: string;
  src: string;
  pill: string;
  hit: string;
  edge: string;
};

const [envSection, postSection, evalSection] = labSections;

const LAYERS: Layer[] = [
  {
    id: "build",
    label: "Build",
    Icon: Box,
    href: envSection.href,
    description: envSection.description,
    src: "/images/hero/layer-build.webp",
    pill: "left-[6%] bottom-[13%]",
    hit: "144,818 260,725 335,725 495,650 690,715 842,818 842,846 495,1012 144,846",
    edge: "150,862 495,1030 834,864",
  },
  {
    id: "train",
    label: "Train",
    Icon: BrainCircuit,
    href: postSection.href,
    description: postSection.description,
    src: "/images/hero/layer-train.webp",
    pill: "right-[-2%] top-[41%]",
    hit: "146,525 320,450 405,395 495,425 575,395 680,450 842,525 842,548 495,714 146,548",
    edge: "152,567 495,733 836,567",
  },
  {
    id: "evaluate",
    label: "Evaluate",
    Icon: BarChart3,
    href: evalSection.href,
    description: evalSection.description,
    src: "/images/hero/layer-evaluate.webp",
    pill: "left-[4%] top-[8%]",
    hit: "146,240 390,125 500,30 610,115 822,240 822,262 495,422 146,262",
    edge: "152,281 495,440 814,281",
  },
];

const VIEW = "0 0 992 1056";
const INK = "var(--color-forest-deep)";
const PAPER = "var(--color-paper)";

/** Cube top faces on the Build plane, in the order their episodes fire. */
const CUBES: [number, number][] = [
  [298, 745], [463, 712], [648, 736], [465, 795], [406, 832], [576, 840], [496, 895],
];

/** Arrows between planes: [x, from y, to y]. The first three feed Train, the rest feed Evaluate. */
const ARROWS: [number, number, number][] = [
  [292, 746, 624], [495, 786, 616], [695, 746, 628],
  [290, 466, 336], [694, 466, 338],
];

const DESCENT = "M575 420 C 574 470, 552 528, 512 574 S 462 622, 478 616 S 500 600, 492 606";

export function HeroStack() {
  const router = useRouter();
  const [phase, setPhase] = useState<"wait" | "play" | "done">("wait");
  const [active, setActive] = useState<LayerId | null>(null);
  const [motion, setMotion] = useState(false);
  const loaded = useRef(0);
  const started = useRef(false);
  const reduced = useRef(false);
  const imgs = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    reduced.current = reduce;
    setMotion(!reduce);
    if (reduce) {
      setPhase("done");
      return;
    }
    const start = () => {
      if (started.current) return;
      started.current = true;
      setPhase("play");
    };
    // Images that finished before hydration never fire onLoad.
    loaded.current = imgs.current.filter((img) => img?.complete).length;
    if (loaded.current >= LAYERS.length) start();
    const fallback = window.setTimeout(start, 1500);
    return () => window.clearTimeout(fallback);
  }, []);

  useEffect(() => {
    if (phase !== "play") return;
    const t = window.setTimeout(() => setPhase("done"), 2300);
    return () => window.clearTimeout(t);
  }, [phase]);

  const onImageLoad = () => {
    loaded.current += 1;
    if (loaded.current >= LAYERS.length && !started.current && !reduced.current) {
      started.current = true;
      setPhase("play");
    }
  };

  const loops = phase === "done" && motion;

  return (
    <figure
      className="hero-stack relative mx-auto w-full max-w-[min(400px,calc((100svh_-_300px)*0.94))] min-w-[260px]"
      data-phase={phase}
      data-active={active ?? undefined}
    >
      <noscript>
        <style>{`.hero-stack .hs-fade{opacity:1!important}`}</style>
      </noscript>

      <div
        role="img"
        aria-label="One plane splits into three layers: Build at the bottom with environment blocks, Train in the middle with a loss surface, and Evaluate on top with a single peak, joined by arrows that point upward."
        className="relative aspect-[992/1056]"
      >
        <svg viewBox={VIEW} className="hs-ring hs-fade absolute inset-0 size-full" aria-hidden>
          <ellipse
            cx="502"
            cy="445"
            rx="402"
            ry="437"
            fill="none"
            stroke={INK}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="0 13"
            opacity="0.7"
          />
        </svg>

        {LAYERS.map((layer, i) => (
          <div key={layer.id} className={`hs-layer hs-fade hs-${layer.id}`}>
            <Image
              ref={(el) => {
                imgs.current[i] = el;
              }}
              src={layer.src}
              alt=""
              fill
              priority
              sizes="(min-width: 768px) 400px, 90vw"
              onLoad={onImageLoad}
              className="pointer-events-none select-none"
            />
            <svg viewBox={VIEW} className="pointer-events-none absolute inset-0 size-full" aria-hidden>
              <polyline
                points={layer.edge}
                fill="none"
                stroke="var(--color-forest)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                className="hs-edge"
              />
              {layer.id === "build" && loops && <BuildLoop />}
              {layer.id === "train" && <Arrows flowing={loops} />}
              {layer.id === "train" && loops && <TrainLoop />}
              {layer.id === "evaluate" && loops && <EvaluateLoop />}
            </svg>
          </div>
        ))}

        <svg
          viewBox={VIEW}
          className="pointer-events-none absolute inset-0 size-full"
          aria-hidden
          onPointerLeave={() => setActive(null)}
        >
          {LAYERS.map((layer) => (
            <polygon
              key={layer.id}
              points={layer.hit}
              fill="transparent"
              className="pointer-events-auto cursor-pointer"
              onPointerEnter={() => setActive(layer.id)}
              onClick={() => router.push(layer.href)}
            />
          ))}
        </svg>
      </div>

      {LAYERS.map(({ id, label, Icon, href, description, pill }) => (
        <Link
          key={id}
          href={href}
          data-layer={id}
          className={`hs-pill hs-fade hs-pill-${id} group absolute ${pill}`}
          onPointerEnter={() => setActive(id)}
          onPointerLeave={() => setActive(null)}
          onFocus={() => setActive(id)}
          onBlur={() => setActive(null)}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-rule-strong bg-paper px-3 py-1 text-[13px] text-ink transition-colors group-hover:border-forest group-focus-visible:border-forest">
            <Icon aria-hidden className="size-3.5 text-forest" strokeWidth={1.7} />
            {label}
          </span>
          <span
            className={`hs-caption pointer-events-none absolute top-full mt-1.5 w-max max-w-[190px] rounded bg-paper/90 px-1.5 py-0.5 font-mono text-[10.5px] leading-snug text-muted ${
              id === "train" ? "right-0 text-right" : "left-0"
            }`}
          >
            {description}
          </span>
        </Link>
      ))}
    </figure>
  );
}

/** Episodes fire across the environment blocks, one after another. */
function BuildLoop() {
  const dur = 3.6;
  return (
    <g>
      {CUBES.map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="22" ry="11" fill="none" stroke={INK} strokeWidth="3.5" opacity="0">
          <animate attributeName="rx" values="20;62;62" keyTimes="0;0.38;1" dur={`${dur}s`} begin={`${i * 0.42}s`} repeatCount="indefinite" />
          <animate attributeName="ry" values="10;31;31" keyTimes="0;0.38;1" dur={`${dur}s`} begin={`${i * 0.42}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.95;0;0" keyTimes="0;0.38;1" dur={`${dur}s`} begin={`${i * 0.42}s`} repeatCount="indefinite" />
        </ellipse>
      ))}
    </g>
  );
}

/** Arrows draw in after the split; once settled, data pulses up them. */
function Arrows({ flowing }: { flowing: boolean }) {
  return (
    <g>
      {/* connector from the Evaluate plane down into the Train surface */}
      <line x1="494" y1="420" x2="494" y2="497" stroke={INK} strokeWidth="3.5" className="hs-arrow" pathLength={1} />
      {ARROWS.map(([x, y1, y2], i) => (
        <g key={i}>
          <line x1={x} y1={y1} x2={x} y2={y2 + 10} stroke={INK} strokeWidth="3.5" className="hs-arrow" pathLength={1} />
          <path d={`M${x} ${y2} l-8 17 h16 z`} fill={INK} className="hs-arrowhead" />
          {flowing && (
            <circle r="6" fill={PAPER} stroke={INK} strokeWidth="3" opacity="0">
              <animateMotion path={`M${x} ${y1} L${x} ${y2 + 18}`} dur="2.8s" begin={`${i < 3 ? 0 : 1.1}s`} keyPoints="0;1;1" keyTimes="0;0.5;1" calcMode="linear" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.08;0.42;0.5;1" dur="2.8s" begin={`${i < 3 ? 0 : 1.1}s`} repeatCount="indefinite" />
            </circle>
          )}
        </g>
      ))}
    </g>
  );
}

/** Gradient descent: a ball rolls off the ridge and settles in the basin. */
function TrainLoop() {
  const dur = "4.2s";
  return (
    <g>
      <path d={DESCENT} fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeDasharray="0 12" opacity="0.55" />
      <circle cx="492" cy="606" r="12" fill="none" stroke={INK} strokeWidth="3" opacity="0">
        <animate attributeName="r" values="10;10;36" keyTimes="0;0.66;1" dur={dur} repeatCount="indefinite" />
        <animate attributeName="opacity" values="0;0;0.9;0" keyTimes="0;0.66;0.7;1" dur={dur} repeatCount="indefinite" />
      </circle>
      <circle r="11" fill={INK} stroke={PAPER} strokeWidth="4">
        <animateMotion
          path={DESCENT}
          dur={dur}
          keyPoints="0;1;1"
          keyTimes="0;0.66;1"
          calcMode="spline"
          keySplines="0.45 0 0.25 1; 0 0 1 1"
          repeatCount="indefinite"
        />
        <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.06;0.9;1" dur={dur} repeatCount="indefinite" />
      </circle>
    </g>
  );
}

/** A contour sweeps up the peak; the summit marks the score. */
function EvaluateLoop() {
  const dur = "4s";
  const sweep = { keyTimes: "0;0.72;1", dur, repeatCount: "indefinite" } as const;
  return (
    <g>
      <ellipse fill="none" stroke={INK} strokeWidth="3" strokeDasharray="9 8" opacity="0">
        <animate attributeName="cx" values="488;505;505" {...sweep} />
        <animate attributeName="cy" values="246;50;50" {...sweep} calcMode="spline" keySplines="0.3 0 0.4 1; 0 0 1 1" />
        <animate attributeName="rx" values="220;6;6" {...sweep} calcMode="spline" keySplines="0.3 0 0.4 1; 0 0 1 1" />
        <animate attributeName="ry" values="98;3;3" {...sweep} calcMode="spline" keySplines="0.3 0 0.4 1; 0 0 1 1" />
        <animate attributeName="opacity" values="0;0.9;0.9;0;0" keyTimes="0;0.08;0.62;0.72;1" dur={dur} repeatCount="indefinite" />
      </ellipse>
      <circle cx="505" cy="44" r="8" fill={INK} stroke={PAPER} strokeWidth="3" opacity="0">
        <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.68;0.74;0.95;1" dur={dur} repeatCount="indefinite" />
      </circle>
      <circle cx="505" cy="44" r="8" fill="none" stroke={INK} strokeWidth="3" opacity="0">
        <animate attributeName="r" values="8;8;40" keyTimes="0;0.72;1" dur={dur} repeatCount="indefinite" />
        <animate attributeName="opacity" values="0;0;0.9;0" keyTimes="0;0.72;0.75;1" dur={dur} repeatCount="indefinite" />
      </circle>
    </g>
  );
}
