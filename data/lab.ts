/**
 * Lab content: environments, post-training runs and evaluation suites.
 *
 * Honesty rules (from the design handoff):
 * - No invented numbers. Unverified results carry tone "amber" and say so.
 * - Missing fields say "To be published" instead of being guessed.
 * - An artifact gets a detail page only when there is real content for it;
 *   otherwise its card links to where the evidence already lives.
 */

export type Kind = "environment" | "run" | "evaluation";
export type Tone = "forest" | "amber" | "muted";

export type Fact = { label: string; value: string; tone?: Tone };
export type LinkItem = { label: string; href: string };

export type Block =
  | { type: "p"; text: string }
  | { type: "schema"; rows: [string, string][] }
  | {
      type: "table";
      columns: string[];
      rows: { cells: string[]; highlight?: boolean }[];
      caption?: string;
    }
  | { type: "callout"; label: string; text: string; tone: "amber" | "forest" }
  | {
      type: "bars";
      label: string;
      unit?: string;
      max: number;
      bars: { label: string; value: number; highlight?: boolean }[];
    };

export type Section = { id: string; title: string; blocks: Block[] };
export type Related = { label: string; title: string; href: string };

export type Artifact = {
  kind: Kind;
  slug: string;
  title: string;
  /** Card meta line, e.g. "Power-grid control · v1 · Oct 2026". */
  meta: string;
  status: { label: string; tone: Tone };
  summary: string;
  facts: [Fact, Fact, Fact];
  cover: string;
  coverAlt: string;
  /** ISO date used for ordering the Lab log. */
  date: string;
  dateLabel: string;
  /** Where "Read …" on the card goes when there is no detail page. */
  readHref?: string;
  readLabel: string;
  links: LinkItem[];
  log: { kindLabel: string; title: string; summary: string; headline: string; tone?: Tone };
  detail?: {
    lede: string;
    version: string;
    versionTone?: Tone;
    strip: (Fact & { href?: string; links?: LinkItem[] })[];
    sections: Section[];
    related: Related[];
  };
};

export const labSections = [
  {
    title: "Environments",
    href: "/lab/environments",
    description: "Simulators, verifiers & locked task sets",
    cover: "/images/cover-environments.webp",
    icon: "box",
  },
  {
    title: "Post-training",
    href: "/lab/post-training",
    description: "SFT, harness learning & runs",
    cover: "/images/cover-post-training.webp",
    icon: "brain",
  },
  {
    title: "Evaluations",
    href: "/lab/evaluations",
    description: "Held-out benchmarks & harnesses",
    cover: "/images/cover-evaluations.webp",
    icon: "chart",
  },
] as const;

const REPO_594 = "https://github.com/premxai/59.4";
const SITE_594 = "https://59-4.vercel.app";
const REPO_AUTOFAB = "https://github.com/premxai/AutoFab";

/* ----------------------------------------------------------------------- */
/* Environments                                                            */
/* ----------------------------------------------------------------------- */

export const environments: Artifact[] = [
  {
    kind: "environment",
    slug: "59-4",
    title: "59.4: Texas grid winter storms",
    meta: "Power-grid control · v1 · Oct 2026",
    status: { label: "● Available", tone: "forest" },
    summary:
      "A locked simulator of the February 2021 grid emergency. An operator model runs hour-by-hour through winter storms. Pass means frequency never crosses the 59.4 Hz line on 2 of 3 seeds.",
    facts: [
      { label: "Tasks", value: "9 practice · 8 held-out" },
      { label: "Verifier", value: "Physics sim, hard metric" },
      { label: "Interface", value: "Python · MongoDB memory" },
    ],
    cover: "/images/lab/env-59-4.webp",
    coverAlt: "Stippled isometric print of a power-grid map tile with transmission towers",
    date: "2026-10-11",
    dateLabel: "Oct 2026",
    readLabel: "Read spec",
    links: [
      { label: "Evidence site ↗", href: SITE_594 },
      { label: "Source ↗", href: REPO_594 },
    ],
    log: {
      kindLabel: "Environment",
      title: "59.4 Texas grid winter-storm simulator",
      summary: "A locked replay of the 2021 grid emergency with 8 unseen storms scored on a hard frequency line.",
      headline: "9 practice · 8 held-out",
    },
    detail: {
      lede: "A locked simulator of the February 2021 grid emergency. It tests whether an operator model can keep frequency above 59.4 Hz through storms it has never seen, scored on a hard physical metric rather than a judge.",
      version: "v1 · Released Oct 11, 2026",
      strip: [
        { label: "Domain", value: "Power-grid control" },
        { label: "Horizon", value: "Hourly decisions, multi-day storms" },
        { label: "Splits", value: "9 practice × 2 · 8 unseen × 3" },
        { label: "Tracks", value: "A in-storm · B + winter prep" },
        {
          label: "Links",
          value: "",
          links: [
            { label: "Evidence site ↗", href: SITE_594 },
            { label: "Source ↗", href: REPO_594 },
          ],
        },
      ],
      sections: [
        {
          id: "objective",
          title: "Objective",
          blocks: [
            {
              type: "p",
              text: "In February 2021, Texas grid frequency stayed below 59.4 Hz for 4 minutes 23 seconds. At nine minutes, generators trip and the whole state goes dark. The environment asks one question: can an operator model hold the line through storms it hasn’t trained on, while keeping as many homes powered as possible?",
            },
            {
              type: "p",
              text: "The simulator is locked. Agents change only the operator’s decisions, never the physics or the scoring.",
            },
          ],
        },
        {
          id: "observation-action",
          title: "Observation & action",
          blocks: [
            {
              type: "p",
              text: "Each hour the operator gets a briefing and picks from a fixed set of levers. Hard limits are enforced after it decides, so a bad decision can’t break the physics.",
            },
            {
              type: "schema",
              rows: [
                ["observation", "Frequency, reserves, load and weather forecast, plus recalled lesson pages from memory"],
                ["action", "Load shedding and restoration steps, reserve dispatch, facility protection"],
                ["guardrails", "Post-decision limits, e.g. keep gas facilities powered while cutting load"],
                ["winter prep (B)", "Track B only: pre-season freeze-proofing and fuel decisions"],
              ],
            },
          ],
        },
        {
          id: "baselines",
          title: "Baselines",
          blocks: [
            {
              type: "p",
              text: "Same frozen operator (Qwen3-30B, never fine-tuned) on Track B. Unseen storms are scored only and never used for learning.",
            },
            {
              type: "table",
              columns: ["Operator notebook", "Unseen passed ↑", "Home-hours dark ↓"],
              rows: [
                { cells: ["Day 1 notebook", "0 / 8", "4.9 B"] },
                { cells: ["Coach’s best guess, no learning", "0 / 8", "0.6 B"] },
                { cells: ["After night 3", "7 / 8", "0.32 B"] },
                { cells: ["After night 5 (best)", "8 / 8", "0.29 B"] },
                { cells: ["Final frozen notebook (reported)", "6 / 8", "0.32 B (−93%)"], highlight: true },
              ],
              caption:
                "Table 1. Each unseen storm runs 3 randomized versions and passes when 2 of 3 survive. We report the final frozen notebook, not the best night.",
            },
          ],
        },
        {
          id: "limitations",
          title: "Limitations",
          blocks: [
            {
              type: "callout",
              tone: "amber",
              label: "Known failure mode",
              text: "On Track A, the test rewarded total darkness, while “pass” measures the single worst hour. Removing one learned habit raised passes to 5/8 but left 1.7× more homes dark. The pass metric and the darkness metric can disagree.",
            },
            {
              type: "p",
              text: "Most of Track B’s gain comes from winter preparation. Tearing out the learned prep drops results from 6/8 to 0/8. Track A isolates in-storm skill: still 0/8 passes, but homes in the dark fell 84%.",
            },
          ],
        },
      ],
      related: [
        { label: "Trained with", title: "Harness learning on a frozen Qwen3-30B", href: "/lab/post-training/harness-learning" },
        { label: "Evaluated by", title: "Unseen-storm suite, 8 × 3 seeds", href: "/lab/evaluations/unseen-storms" },
        { label: "Context", title: "Built at the MongoDB Harness Engineering hackathon, SF Tech Week", href: REPO_594 },
      ],
    },
  },
  {
    kind: "environment",
    slug: "autofab",
    title: "AutoFab: verified chip orders",
    meta: "Digital logic · v8 · Oct 2026",
    status: { label: "● Available", tone: "forest" },
    summary:
      "Agents turn plain-English orders into small logic chips. A code inspector, not a model, flattens each design and tests every possible input against hidden fab rules.",
    facts: [
      { label: "Tasks", value: "40-chip frozen exam" },
      { label: "Verifier", value: "Exhaustive truth table" },
      { label: "Interface", value: "Python · FastAPI stage" },
    ],
    cover: "/images/lab/env-autofab.webp",
    coverAlt: "Stippled isometric print of a small chip-fabrication floor",
    date: "2026-10-17",
    dateLabel: "Oct 2026",
    readLabel: "Read spec",
    links: [
      { label: "Results ↗", href: REPO_AUTOFAB },
      { label: "Source ↗", href: REPO_AUTOFAB },
    ],
    log: {
      kindLabel: "Environment",
      title: "AutoFab chip-order environment",
      summary: "Plain-English chip orders graded by an inspector that tests every input against hidden fab rules.",
      headline: "Exhaustive truth-table verifier",
    },
    detail: {
      lede: "A task world where a team of agents turns plain-English orders into small combinational logic chips. Every finished blueprint is graded by plain code that tests every possible input.",
      version: "v8 · Oct 2026",
      strip: [
        { label: "Domain", value: "Combinational logic design" },
        { label: "Agents", value: "Architect · designers · assembler" },
        { label: "Verifier", value: "Code inspector, all inputs" },
        { label: "Interface", value: "Python · FastAPI stage" },
        { label: "Links", value: "", links: [{ label: "Source ↗", href: REPO_AUTOFAB }] },
      ],
      sections: [
        {
          id: "objective",
          title: "Objective",
          blocks: [
            {
              type: "p",
              text: "An order like “a door lock that opens only for codes 3, 9, 13, 14” goes to an architect agent, then part designers, then an assembler. The finished blueprint goes to an inspector that is plain code. It flattens the design, tests every possible input, and checks hidden fab rules.",
            },
            {
              type: "p",
              text: "Between shifts the factory may change one thing about itself. A change is kept only if it wins on a fresh validation batch, so the environment rewards improvements that actually hold up.",
            },
          ],
        },
        {
          id: "checks",
          title: "What the inspector checks",
          blocks: [
            {
              type: "schema",
              rows: [
                ["correctness", "Exhaustive truth table: the right output on every possible input"],
                ["fab rules", "Hidden structural rules: unique names, valid gate types, 1–2 inputs, mapped outputs"],
                ["budget", "At most 3 capped attempts, with the inspector’s note fed back between attempts"],
              ],
            },
          ],
        },
      ],
      related: [
        { label: "Evaluated by", title: "AutoFab 40-chip exam", href: "/lab/evaluations/autofab" },
        { label: "Write-up", title: "AutoFab: eight versions, one frozen exam", href: REPO_AUTOFAB },
        { label: "Context", title: "Built at the Recursive Agents Hackathon, San Francisco", href: REPO_AUTOFAB },
      ],
    },
  },
  {
    kind: "environment",
    slug: "echotown",
    title: "Echotown: emergent emotion",
    meta: "Multi-agent social sim · Apr 2026",
    status: { label: "● Available", tone: "forest" },
    summary:
      "A generative-agent town where a 72-feature LSTM predicts emotional state from experience alone, with no hard-coded rules. Built for controlled scenarios and ablations.",
    facts: [
      { label: "Tasks", value: "205,940 agent-steps" },
      { label: "Verifier", value: "Gallup 2024 baselines" },
      { label: "Interface", value: "Django · PyTorch" },
    ],
    cover: "/images/lab/env-echotown.webp",
    coverAlt: "Stippled isometric print of a small town of houses",
    date: "2026-04-20",
    dateLabel: "Apr 2026",
    readHref: "/projects/emotion-engine",
    readLabel: "Read case study",
    links: [
      { label: "Live town ↗", href: "https://echotown.live/" },
      { label: "Source ↗", href: "https://github.com/premxai/emotion_engine" },
    ],
    log: {
      kindLabel: "Environment",
      title: "Echotown generative-agent town",
      summary: "A town of generative agents built for controlled emotion scenarios and ablations.",
      headline: "205,940 agent-steps",
    },
  },
  {
    kind: "environment",
    slug: "battle-arena",
    title: "Competitive battle arena",
    meta: "Turn-based strategy · Draft",
    status: { label: "○ In preparation", tone: "amber" },
    summary:
      "A turn-based battle environment for policy training, with legality checks and game-outcome rewards. The spec and baselines publish together with the SFT policy’s reproduction.",
    facts: [
      { label: "Tasks", value: "Ladder games · move match" },
      { label: "Verifier", value: "Game engine, win/loss" },
      { label: "Interface", value: "To be published", tone: "muted" },
    ],
    cover: "/images/lab/env-battle-arena.webp",
    coverAlt: "Stippled isometric print of an abstract strategy board",
    date: "2026-06-01",
    dateLabel: "2026",
    readHref: "/lab/post-training/battle-sft",
    readLabel: "Linked run",
    links: [],
    log: {
      kindLabel: "Environment",
      title: "Competitive battle arena",
      summary: "Turn-based battle environment; spec publishes with the SFT policy reproduction.",
      headline: "In preparation",
      tone: "amber",
    },
  },
];

/* ----------------------------------------------------------------------- */
/* Post-training runs                                                      */
/* ----------------------------------------------------------------------- */

export const runs: Artifact[] = [
  {
    kind: "run",
    slug: "harness-learning",
    title: "Same weights, a better operator",
    meta: "Harness learning · Qwen3-30B frozen · Oct 2026",
    status: { label: "● Published", tone: "forest" },
    summary:
      "A frozen Qwen3-30B runs the 59.4 grid. Claude coaches it nightly by editing its notebook; each edit is A/B-tested on failed storms, passing storms and calm days, and kept only if nothing gets worse.",
    facts: [
      { label: "Unseen storms", value: "0/8 → 6/8 final" },
      { label: "Home-hours dark", value: "4.9 B → 0.32 B (−93%)" },
      { label: "Gradient steps", value: "None, weights frozen" },
    ],
    cover: "/images/lab/run-harness-learning.webp",
    coverAlt: "Stippled print of a sealed glass cube holding a frozen network, fed by an open notebook",
    date: "2026-10-11",
    dateLabel: "Oct 2026",
    readLabel: "Read run card",
    links: [
      { label: "Environment →", href: "/lab/environments/59-4" },
      { label: "Source ↗", href: REPO_594 },
    ],
    log: {
      kindLabel: "Post-training",
      title: "Harness learning on a frozen Qwen3-30B",
      summary: "The weights never change. A coach model edits the operator’s notebook nightly, and each edit is A/B-tested.",
      headline: "0/8 → 6/8 storms · −93% dark",
    },
    detail: {
      lede: "Learning without a gradient. A frozen Qwen3-30B operates the 59.4 grid while a coach model edits its notebook each night. An edit survives only if it helps on failed storms without hurting passing storms or calm days.",
      version: "Run Oct 11, 2026",
      strip: [
        { label: "Base model", value: "Qwen3-30B (frozen)" },
        { label: "Method", value: "Notebook edits, A/B gated" },
        { label: "Primary eval", value: "8 unseen storms × 3 seeds" },
        { label: "Environment", value: "59.4, Track B", href: "/lab/environments/59-4" },
        { label: "Links", value: "", links: [{ label: "Source ↗", href: REPO_594 }, { label: "Evidence ↗", href: SITE_594 }] },
      ],
      sections: [
        {
          id: "recipe",
          title: "How it learns",
          blocks: [
            {
              type: "p",
              text: "The operator’s weights never change. What changes is its notebook: the lesson pages it recalls from memory before each decision. Every night a coach model reads the day’s failures and proposes edits.",
            },
            {
              type: "schema",
              rows: [
                ["operator", "Qwen3-30B, frozen, never fine-tuned"],
                ["coach", "Claude, proposing notebook edits between nights"],
                ["gate", "An edit is A/B-tested on failed storms, passing storms and calm days, and kept only if nothing gets worse"],
                ["held out", "8 unseen storms, scored only, never used for learning"],
              ],
            },
          ],
        },
        {
          id: "results",
          title: "Results",
          blocks: [
            {
              type: "bars",
              label: "Unseen storms passed, of 8",
              max: 8,
              bars: [
                { label: "Day 1", value: 0 },
                { label: "No-learning guess", value: 0 },
                { label: "Night 3", value: 7 },
                { label: "Night 5", value: 8 },
                { label: "Final", value: 6, highlight: true },
              ],
            },
            {
              type: "table",
              columns: ["Operator notebook", "Unseen passed ↑", "Home-hours dark ↓"],
              rows: [
                { cells: ["Day 1 notebook", "0 / 8", "4.9 B"] },
                { cells: ["Coach’s best guess, no learning", "0 / 8", "0.6 B"] },
                { cells: ["After night 3", "7 / 8", "0.32 B"] },
                { cells: ["After night 5 (best)", "8 / 8", "0.29 B"] },
                { cells: ["Final frozen notebook (reported)", "6 / 8", "0.32 B (−93%)"], highlight: true },
              ],
              caption: "Table 1. Track B. We report the final frozen notebook, not the best night.",
            },
          ],
        },
        {
          id: "limitations",
          title: "Limitations",
          blocks: [
            {
              type: "callout",
              tone: "amber",
              label: "Read with care",
              text: "Most of Track B’s gain comes from learned winter preparation: removing it drops results from 6/8 to 0/8. On Track A (in-storm skill only) passes stay at 0/8, though homes in the dark fell 84%.",
            },
          ],
        },
      ],
      related: [
        { label: "Environment", title: "59.4: Texas grid winter storms", href: "/lab/environments/59-4" },
        { label: "Evaluation", title: "Unseen-storm suite (59.4)", href: "/lab/evaluations/unseen-storms" },
        { label: "Source", title: "premxai/59.4 on GitHub", href: REPO_594 },
      ],
    },
  },
  {
    kind: "run",
    slug: "battle-sft",
    title: "Pokémon battle policy (SFT)",
    meta: "SFT · Ministral-3-8B · 2026",
    status: { label: "◐ Verifying", tone: "amber" },
    summary:
      "Ministral-3-8B fine-tuned on 80k battle traces to pick moves the way grandmaster players do. Evaluated on held-out move agreement and live games. Numbers are author-reported until the eval is re-run.",
    facts: [
      { label: "Data", value: "80k battle traces" },
      { label: "Grandmaster match", value: "15.2% → 53.5%", tone: "amber" },
      { label: "Live games", value: "183 / 229 won" },
    ],
    cover: "/images/lab/run-battle-sft.webp",
    coverAlt: "Stippled print of a strategy board with a branching move tree",
    date: "2026-05-01",
    dateLabel: "2026",
    readLabel: "Read run card",
    links: [{ label: "Battle arena →", href: "/lab/environments" }],
    log: {
      kindLabel: "Post-training",
      title: "Competitive Pokémon policy (SFT)",
      summary: "Ministral-3-8B fine-tuned on 80k battle traces; evaluated on grandmaster move agreement and live games.",
      headline: "15.2% → 53.5% · verifying",
      tone: "amber",
    },
    detail: {
      lede: "Ministral-3-8B fine-tuned on 80k expert battle traces to choose moves in competitive singles. Evaluated on agreement with grandmaster play and in live games.",
      version: "Run 2026 · Author-reported",
      versionTone: "amber",
      strip: [
        { label: "Base model", value: "Ministral-3-8B" },
        { label: "Method", value: "SFT on 80k traces" },
        { label: "Primary eval", value: "Grandmaster move match" },
        { label: "Inference", value: "0.09 s per turn" },
        { label: "Status", value: "Verification pending", tone: "amber" },
      ],
      sections: [
        {
          id: "model-card",
          title: "Model card",
          blocks: [
            {
              type: "p",
              text: "A small open model learns competitive move selection by imitating expert play. The question: how close can 8B parameters get to grandmaster decisions, and does imitation turn into wins against live opponents?",
            },
            {
              type: "p",
              text: "This page shows the numbers as reported in my training notes. Each one gets its source link once the eval config is released.",
            },
          ],
        },
        {
          id: "recipe",
          title: "Training recipe",
          blocks: [
            { type: "p", text: "Fields stay blank until they can be sourced from code. No guessed hyperparameters." },
            {
              type: "schema",
              rows: [
                ["base model", "Ministral-3-8B. Exact release ID added with the config."],
                ["data", "80k expert battle traces. Provenance and license documented before any dataset link."],
                ["method", "Supervised fine-tuning: next-move prediction from battle state"],
                ["compute", "To be published with the run config"],
              ],
            },
          ],
        },
        {
          id: "results",
          title: "Results",
          blocks: [
            { type: "p", text: "Base vs. tuned on the same evaluation. Games won counts draws in the denominator." },
            {
              type: "table",
              columns: ["Metric", "Base", "SFT policy"],
              rows: [
                { cells: ["Live games won", "—", "183 / 229"] },
                { cells: ["Latency per turn", "—", "0.09 s"] },
                { cells: ["Grandmaster move agreement", "15.2%", "53.5%"], highlight: true },
              ],
              caption:
                "Table 1. Author-reported. Before release: exact model ID, eval split size, game protocol and latency hardware. 183/229 ≈ 79.9%.",
            },
          ],
        },
        {
          id: "limitations",
          title: "Limitations",
          blocks: [
            {
              type: "callout",
              tone: "amber",
              label: "Verification pending",
              text: "These results haven’t been reproduced from a released config yet. Weights and data get linked only after their rights are confirmed.",
            },
            {
              type: "p",
              text: "Move agreement measures imitation, not strength. Live win rate depends on the opponent pool, which will be published with the game protocol.",
            },
          ],
        },
      ],
      related: [
        { label: "Environment", title: "Competitive battle arena (in preparation)", href: "/lab/environments" },
        { label: "Evaluation", title: "Battle policy: grandmaster agreement", href: "/lab/evaluations" },
      ],
    },
  },
  {
    kind: "run",
    slug: "cpp-code",
    title: "C++ code post-training",
    meta: "SFT · Qwen (C++) · Dec 2026",
    status: { label: "○ In progress", tone: "muted" },
    summary:
      "Post-training a Qwen model for C++ generation against compile-and-test verifiers. The run card goes up once the training and eval splits are frozen.",
    facts: [
      { label: "Verifier", value: "Compile + unit tests" },
      { label: "Baseline → tuned", value: "Not published", tone: "muted" },
      { label: "Compute", value: "To be published", tone: "muted" },
    ],
    cover: "/images/lab/run-cpp-code.webp",
    coverAlt: "Stippled print of code blocks passing through a compile-and-test gate",
    date: "2026-12-01",
    dateLabel: "Dec 2026",
    readLabel: "Run card soon",
    links: [],
    log: {
      kindLabel: "Post-training",
      title: "C++ code post-training",
      summary: "Post-training a Qwen model for C++ against compile-and-test verifiers.",
      headline: "Results not published",
      tone: "muted",
    },
  },
];

/* ----------------------------------------------------------------------- */
/* Evaluations                                                             */
/* ----------------------------------------------------------------------- */

export const evaluations: Artifact[] = [
  {
    kind: "evaluation",
    slug: "autofab",
    title: "AutoFab 40-chip exam",
    meta: "Code verifier · Oct 2026",
    status: { label: "● Frozen", tone: "forest" },
    summary:
      "A frozen held-out exam for self-improving chip-design agents. A code verifier checks every input, so nothing gets graded by another model.",
    facts: [
      { label: "Split", value: "40 chips · 6 rungs" },
      { label: "Pass rate", value: "12% → 40% (v1 → v8)" },
      { label: "Cost per chip", value: "$0.007 → $0.005" },
    ],
    cover: "/images/lab/eval-autofab.webp",
    coverAlt: "Stippled print of a tray of 40 chips under a magnifying inspector",
    date: "2026-10-17",
    dateLabel: "Oct 2026",
    readLabel: "Read suite",
    links: [
      { label: "Leaderboard ↗", href: REPO_AUTOFAB },
      { label: "Source ↗", href: REPO_AUTOFAB },
    ],
    log: {
      kindLabel: "Evaluation",
      title: "AutoFab 40-chip exam",
      summary: "A frozen held-out exam for self-improving chip-design agents, graded by code.",
      headline: "12% → 40% pass (v1 → v8)",
    },
    detail: {
      lede: "A held-out exam for a team of agents that designs small logic chips from plain-English orders. It was frozen before any learning started and is never used for learning. Every answer is graded by code.",
      version: "Suite v1 · Run Oct 17, 2026",
      strip: [
        { label: "Scope", value: "Combinational logic design" },
        { label: "Split", value: "40 chips, 6 difficulty rungs" },
        { label: "Grader", value: "Code inspector, all inputs" },
        { label: "Metrics", value: "Pass ↑ · gates ↓ · $/chip ↓" },
        { label: "Links", value: "", links: [{ label: "Report ↗", href: REPO_AUTOFAB }, { label: "Source ↗", href: REPO_AUTOFAB }] },
      ],
      sections: [
        {
          id: "methodology",
          title: "Methodology",
          blocks: [
            {
              type: "p",
              text: "An order like “a door lock that opens only for codes 3, 9, 13, 14” goes to an architect agent, then part designers, then an assembler. The finished blueprint goes to an inspector that is plain code. It flattens the design, tests every possible input, and checks hidden fab rules.",
            },
            {
              type: "p",
              text: "Between shifts the factory may change one thing about itself. A change is kept only if it wins on a fresh validation batch. The 40-chip exam measures each snapshot and never feeds back into learning.",
            },
          ],
        },
        {
          id: "grading",
          title: "Grading",
          blocks: [
            {
              type: "p",
              text: "A chip passes only if the first three checks hold. The fourth protects the split. Nothing is scored by a language model.",
            },
            {
              type: "schema",
              rows: [
                ["correctness", "Exhaustive truth table: the right output on every possible input"],
                ["fab rules", "Hidden structural rules: unique names, valid gate types, 1–2 inputs, mapped outputs"],
                ["budget", "At most 3 capped attempts, with the inspector’s note fed back between attempts"],
                ["leakage", "Exam frozen before shift 1. Keep-or-rollback decisions use a separate fresh batch."],
              ],
            },
          ],
        },
        {
          id: "leaderboard",
          title: "Leaderboard",
          blocks: [
            {
              type: "p",
              text: "Factory snapshots on the frozen exam, n = 40 chips each. vN is the team after N−1 shifts.",
            },
            {
              type: "bars",
              label: "Exam pass rate, %",
              unit: "%",
              max: 50,
              bars: [
                { label: "v1", value: 12 },
                { label: "v5", value: 38 },
                { label: "v8", value: 40, highlight: true },
              ],
            },
            {
              type: "table",
              columns: ["Factory version", "Exam pass ↑", "Gates vs best · $/chip"],
              rows: [
                { cells: ["v1, starting team", "12%", "1.74× · $0.007"] },
                { cells: ["v5", "38%", "1.32× · $0.006"] },
                { cells: ["v8, latest", "40%", "1.29× · $0.005"], highlight: true },
              ],
              caption:
                "Table 1. Generated by tools/report.py from runs/run.json using real inference calls, not typed by hand. Ties are not ranked.",
            },
          ],
        },
        {
          id: "limitations",
          title: "Limitations",
          blocks: [
            {
              type: "callout",
              tone: "amber",
              label: "Read with care",
              text: "The gate rejected all 8 structural changes the factory proposed. The v1 → v8 gain comes from accumulated lessons and verified library parts. At n = 40, v5 vs v8 is within noise (±8 pp).",
            },
            {
              type: "p",
              text: "The dominant remaining failure is “spiral”: designers loop on unfamiliar functions (24 of v8’s failures). A loop-cutter change was tried in shift 3 and reverted because the pass rate didn’t move beyond noise.",
            },
          ],
        },
      ],
      related: [
        { label: "Environment", title: "AutoFab: verified chip orders", href: "/lab/environments/autofab" },
        { label: "Source", title: "Self-improving agent factory with receipts", href: REPO_AUTOFAB },
        { label: "Context", title: "Built at the Recursive Agents Hackathon, San Francisco", href: REPO_AUTOFAB },
      ],
    },
  },
  {
    kind: "evaluation",
    slug: "unseen-storms",
    title: "Unseen-storm suite (59.4)",
    meta: "Physics sim · Oct 2026",
    status: { label: "● Frozen", tone: "forest" },
    summary:
      "8 held-out winter storms × 3 randomized seeds, scored only and never used for learning. Pass = the grid holds 59.4 Hz on 2 of 3 seeds.",
    facts: [
      { label: "Split", value: "8 storms × 3 seeds" },
      { label: "Storms passed", value: "0/8 → 6/8" },
      { label: "Home-hours dark", value: "−93%" },
    ],
    cover: "/images/lab/eval-unseen-storms.webp",
    coverAlt: "Stippled print of a winter storm over a power-grid map with eight sealed envelopes",
    date: "2026-10-11",
    dateLabel: "Oct 2026",
    readLabel: "Read suite",
    links: [
      { label: "Environment →", href: "/lab/environments/59-4" },
      { label: "Source ↗", href: REPO_594 },
    ],
    log: {
      kindLabel: "Evaluation",
      title: "Unseen-storm suite (59.4)",
      summary: "8 held-out winter storms × 3 randomized seeds, scored only and never used for learning.",
      headline: "8 storms × 3 seeds · physics-graded",
    },
    detail: {
      lede: "Eight winter storms the operator never practiced on, each run with three randomized seeds. The suite was frozen before learning began and is scored only.",
      version: "Suite v1 · Oct 11, 2026",
      strip: [
        { label: "Scope", value: "Grid operation in winter storms" },
        { label: "Split", value: "8 unseen storms × 3 seeds" },
        { label: "Grader", value: "Physics simulator" },
        { label: "Metrics", value: "Pass ↑ · home-hours dark ↓" },
        { label: "Links", value: "", links: [{ label: "Evidence ↗", href: SITE_594 }, { label: "Source ↗", href: REPO_594 }] },
      ],
      sections: [
        {
          id: "protocol",
          title: "Protocol",
          blocks: [
            {
              type: "schema",
              rows: [
                ["split", "9 practice storms × 2 for learning; 8 unseen storms × 3 seeds, scored only"],
                ["pass", "Frequency never crosses the 59.4 Hz line, on at least 2 of 3 seeds"],
                ["secondary", "Home-hours in the dark, summed across the storm"],
                ["leakage", "Unseen storms never feed back into the notebook or the coach"],
              ],
            },
          ],
        },
        {
          id: "results",
          title: "Results",
          blocks: [
            {
              type: "table",
              columns: ["Operator notebook", "Unseen passed ↑", "Home-hours dark ↓"],
              rows: [
                { cells: ["Day 1 notebook", "0 / 8", "4.9 B"] },
                { cells: ["Coach’s best guess, no learning", "0 / 8", "0.6 B"] },
                { cells: ["After night 3", "7 / 8", "0.32 B"] },
                { cells: ["After night 5 (best)", "8 / 8", "0.29 B"] },
                { cells: ["Final frozen notebook (reported)", "6 / 8", "0.32 B (−93%)"], highlight: true },
              ],
              caption: "Table 1. Track B, frozen Qwen3-30B operator. We report the final frozen notebook, not the best night.",
            },
          ],
        },
        {
          id: "limitations",
          title: "Limitations",
          blocks: [
            {
              type: "callout",
              tone: "amber",
              label: "Metrics can disagree",
              text: "Pass measures the single worst hour, while darkness sums over the storm. On Track A, removing one learned habit raised passes to 5/8 but left 1.7× more homes dark.",
            },
          ],
        },
      ],
      related: [
        { label: "Environment", title: "59.4: Texas grid winter storms", href: "/lab/environments/59-4" },
        { label: "Run", title: "Harness learning on a frozen Qwen3-30B", href: "/lab/post-training/harness-learning" },
      ],
    },
  },
  {
    kind: "evaluation",
    slug: "packai",
    title: "PackAI failed-task benchmark",
    meta: "Task replay · 2026",
    status: { label: "● Available", tone: "forest" },
    summary:
      "Coding-agent tasks that had already failed, re-run through DAG-planned parallel orchestration of three coding agents and graded on completion.",
    facts: [
      { label: "Tasks", value: "Previously failed only" },
      { label: "Grader", value: "Task completion" },
      { label: "Completed", value: "68% of failed tasks" },
    ],
    cover: "/images/lab/eval-packai.webp",
    coverAlt: "Stippled print of task boxes on a loop that splits into three lanes",
    date: "2026-03-01",
    dateLabel: "2026",
    readHref: "/projects/packai",
    readLabel: "Read case study",
    links: [{ label: "Source ↗", href: "https://github.com/premxai/PackAI" }],
    log: {
      kindLabel: "Evaluation",
      title: "PackAI failed-task benchmark",
      summary: "Previously failed coding-agent tasks, re-run through DAG-planned parallel orchestration.",
      headline: "68% of failed tasks completed",
    },
  },
  {
    kind: "evaluation",
    slug: "grandmaster-agreement",
    title: "Grandmaster agreement",
    meta: "Expert match · 2026",
    status: { label: "◐ Verifying", tone: "amber" },
    summary:
      "Move agreement with grandmaster-level play for the Pokémon battle policy, plus live games and per-turn latency. Re-run pending before numbers are final.",
    facts: [
      { label: "Move match", value: "15.2% → 53.5%", tone: "amber" },
      { label: "Live games", value: "183 / 229 won" },
      { label: "Latency", value: "0.09 s per turn" },
    ],
    cover: "/images/lab/eval-grandmaster.webp",
    coverAlt: "Stippled print of two matched trees rising from a strategy board",
    date: "2026-05-01",
    dateLabel: "2026",
    readHref: "/lab/post-training/battle-sft",
    readLabel: "Read run card",
    links: [],
    log: {
      kindLabel: "Evaluation",
      title: "Pokémon policy: grandmaster agreement",
      summary: "Move agreement with grandmaster-level play, plus live games and per-turn latency.",
      headline: "183 / 229 live games won · verifying",
      tone: "amber",
    },
  },
  {
    kind: "evaluation",
    slug: "emotion-engine",
    title: "Emotion Engine vs. human baselines",
    meta: "Statistical · Apr 2026",
    status: { label: "● Published", tone: "forest" },
    summary:
      "Ablations and statistical comparison of a 72-feature LSTM in a generative-agent town against Gallup 2024 human emotion baselines.",
    facts: [
      { label: "Scale", value: "205,940 agent-steps" },
      { label: "Significance", value: "p = 3.3e-113" },
      { label: "Baseline", value: "Gallup 2024" },
    ],
    cover: "/images/lab/eval-emotion-engine.webp",
    coverAlt: "Stippled print of a small town under two overlapping bell curves",
    date: "2026-04-20",
    dateLabel: "Apr 2026",
    readHref: "/projects/emotion-engine",
    readLabel: "Read case study",
    links: [
      { label: "Live town ↗", href: "https://echotown.live/" },
      { label: "Source ↗", href: "https://github.com/premxai/emotion_engine" },
    ],
    log: {
      kindLabel: "Evaluation",
      title: "Emotion Engine: emergence vs. human baselines",
      summary: "Ablations and statistical comparison of a 72-feature LSTM against Gallup 2024 baselines.",
      headline: "p = 3.3e-113 · 205,940 steps",
    },
  },
  {
    kind: "evaluation",
    slug: "agloe",
    title: "Agloe provenance traps",
    meta: "Planted traps · 2026",
    status: { label: "● Available", tone: "forest" },
    summary:
      "Planted “trap streets” measure whether a mistake copied between agents in a swarm can be traced back to the exact copy it came from.",
    facts: [
      { label: "Method", value: "Planted fake facts" },
      { label: "Traceable", value: "25–50% → 100%" },
      { label: "Scope", value: "Agent swarms" },
    ],
    cover: "/images/lab/eval-agloe.webp",
    coverAlt: "Stippled print of copied maps traced back to one pinned street",
    date: "2026-06-15",
    dateLabel: "2026",
    readHref: "/projects/agloe",
    readLabel: "Read case study",
    links: [{ label: "Source ↗", href: "https://github.com/premxai/agloe" }],
    log: {
      kindLabel: "Evaluation",
      title: "Agloe: provenance traceability for agent swarms",
      summary: "Planted “trap streets” measure whether a copied mistake can be traced to the exact copy it came from.",
      headline: "25–50% → 100% traceable",
    },
  },
];

export const sectionPath: Record<Kind, string> = {
  environment: "/lab/environments",
  run: "/lab/post-training",
  evaluation: "/lab/evaluations",
};

export function artifactHref(a: Artifact): string | undefined {
  if (a.detail) return `${sectionPath[a.kind]}/${a.slug}`;
  return a.readHref;
}

export const allArtifacts: Artifact[] = [...environments, ...runs, ...evaluations];

/** True when only the year is known (dateLabel "2026"); its ISO date is a placeholder. */
const yearOnly = (a: Artifact) => /^\d{4}$/.test(a.dateLabel);

/**
 * Lab log rows, newest first. Year-only entries go after the dated ones of the
 * same year, so a placeholder date never puts them between two real months.
 * Evaluations that duplicate a run are kept: they are distinct artifacts.
 */
export const labLog = [...allArtifacts].sort((a, b) => {
  const year = b.date.slice(0, 4).localeCompare(a.date.slice(0, 4));
  if (year !== 0) return year;
  if (yearOnly(a) !== yearOnly(b)) return yearOnly(a) ? 1 : -1;
  return b.date.localeCompare(a.date);
});
