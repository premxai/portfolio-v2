import { cn } from "@/lib/cn";
import type { Block } from "@/data/lab";

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => (
        <BlockView key={i} block={b} />
      ))}
    </>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return <p className="t-body text-ink text-pretty">{block.text}</p>;

    case "schema":
      return (
        <dl className="flex flex-col border-t border-rule">
          {block.rows.map(([k, v]) => (
            <div key={k} className="flex flex-col gap-1 border-b border-rule py-[14px] sm:flex-row sm:gap-6">
              <dt className="w-[170px] shrink-0 font-mono text-[13px] leading-6 text-forest">{k}</dt>
              <dd
                className={cn(
                  "text-[17px] leading-[26px]",
                  /^To be published|^Not published/.test(v) ? "text-muted" : "text-ink",
                )}
              >
                {v}
              </dd>
            </div>
          ))}
        </dl>
      );

    case "table":
      return (
        <figure className="flex flex-col gap-3">
          <div className="overflow-x-auto rounded-lg border border-rule">
            <table className="w-full min-w-[520px] border-collapse text-left">
              <thead className="bg-surface">
                <tr className="border-b border-rule">
                  {block.columns.map((c, i) => (
                    <th
                      key={c}
                      scope="col"
                      className={cn(
                        "px-[18px] py-3 font-mono text-[11px] font-normal uppercase leading-[14px] tracking-[0.06em] text-muted",
                        i > 0 && "text-right",
                      )}
                    >
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((r, ri) => (
                  <tr
                    key={ri}
                    className={cn(
                      ri < block.rows.length - 1 && "border-b border-rule",
                      r.highlight && "bg-forest-soft text-forest-deep font-semibold",
                    )}
                  >
                    {r.cells.map((c, ci) =>
                      ci === 0 ? (
                        <th key={ci} scope="row" className={cn("px-[18px] py-[13px] text-[16px] leading-[22px]", !r.highlight && "font-normal")}>
                          {c}
                        </th>
                      ) : (
                        <td key={ci} className="px-[18px] py-[13px] text-right font-mono text-[14px] leading-[22px] whitespace-nowrap">
                          {c}
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.caption && (
            <figcaption className="text-[15px] italic leading-[21px] text-muted">{block.caption}</figcaption>
          )}
        </figure>
      );

    case "callout":
      return (
        <aside
          className={cn(
            "flex flex-col gap-2 border-l-[3px] bg-surface px-[22px] py-[18px]",
            block.tone === "amber" ? "border-amber-line" : "border-forest",
          )}
        >
          <p className={cn("eyebrow", block.tone === "amber" ? "text-amber" : "text-forest")}>{block.label}</p>
          <p className="text-[17px] leading-[28px] text-ink">{block.text}</p>
        </aside>
      );

    case "bars":
      return (
        <figure className="rounded-lg border border-rule bg-card p-5 md:p-6">
          <figcaption className="eyebrow mb-4">{block.label}</figcaption>
          <ul className="flex flex-col gap-3">
            {block.bars.map((bar) => (
              <li key={bar.label} className="grid grid-cols-[110px_1fr_56px] items-center gap-3 sm:grid-cols-[150px_1fr_56px]">
                <span className="text-[15px] leading-5 text-ink">{bar.label}</span>
                <span className="relative h-3 rounded-sm bg-surface" aria-hidden>
                  <span
                    className={cn("absolute inset-y-0 left-0 rounded-sm", bar.highlight ? "bg-forest" : "bg-rule-strong")}
                    style={{ width: `${Math.max((bar.value / block.max) * 100, bar.value === 0 ? 0 : 2)}%` }}
                  />
                </span>
                <span className={cn("text-right font-mono text-[14px]", bar.highlight ? "text-forest font-medium" : "text-ink")}>
                  {bar.value}
                  {block.unit ?? ""}
                </span>
              </li>
            ))}
          </ul>
        </figure>
      );
  }
}
