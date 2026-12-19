import Link from "next/link";
import { cn } from "@/lib/cn";
import type { Tone } from "@/data/lab";

/** Mono uppercase breadcrumb, e.g. "LAB / ENVIRONMENTS / 59.4". */
export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-3 gap-y-1 section-label">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-3">
            {i > 0 && <span aria-hidden>/</span>}
            {item.href ? (
              <Link href={item.href} className="link-quiet">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Page title block used by every index and detail page. */
export function PageHeading({
  crumbs,
  title,
  lede,
  aside,
  rule = true,
  size = "lg",
}: {
  crumbs: { label: string; href?: string }[];
  title: React.ReactNode;
  lede?: React.ReactNode;
  aside?: React.ReactNode;
  rule?: boolean;
  size?: "lg" | "md";
}) {
  return (
    <header className="container-page">
      <div
        className={cn(
          "flex flex-col gap-6 pt-10 pb-7 md:flex-row md:items-end md:justify-between md:pt-14",
          rule && "border-b border-rule-strong",
        )}
      >
        <div className="flex max-w-[760px] flex-col gap-4">
          <Breadcrumb items={crumbs} />
          <h1
            className={cn(
              "font-medium tracking-[-0.025em] text-ink text-balance",
              size === "lg"
                ? "t-h1"
                : "t-h1",
            )}
          >
            {title}
          </h1>
          {lede && (
            <p className="t-lede text-muted text-pretty">
              {lede}
            </p>
          )}
        </div>
        {aside && <div className="shrink-0 font-mono text-[12px] leading-4 text-muted">{aside}</div>}
      </div>
    </header>
  );
}

export const toneText: Record<Tone, string> = {
  forest: "text-forest",
  amber: "text-amber",
  muted: "text-muted",
};

export function StatusTag({ label, tone }: { label: string; tone: Tone }) {
  return <span className={cn("shrink-0 whitespace-nowrap font-mono text-[11px] leading-[14px] tracking-[0.02em]", toneText[tone])}>{label}</span>;
}

/** External link helper that always sets target/rel. */
export function ExtLink({
  href,
  className,
  children,
  ...rest
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">) {
  const external = /^https?:|^mailto:/.test(href);
  if (!external) {
    return (
      <Link href={href} className={className} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      className={className}
      {...rest}
      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

/** Thin labelled row list, used for "Related artifacts" and similar. */
export function RowList({
  title,
  rows,
}: {
  title: string;
  rows: { label: string; title: string; href?: string }[];
}) {
  return (
    <div className="flex flex-col">
      <p className="eyebrow border-b border-ink pb-3">{title}</p>
      {rows.map((r) => {
        const inner = (
          <>
            <span className="w-[120px] shrink-0 font-mono text-[12px] leading-5 text-muted">{r.label}</span>
            <span className="grow text-[17px] leading-6 text-ink">{r.title}</span>
            {r.href && (
              <span aria-hidden className="text-[18px] leading-6 text-ink transition-transform group-hover:translate-x-0.5">
                {/^https?:/.test(r.href) ? "↗" : "→"}
              </span>
            )}
          </>
        );
        return r.href ? (
          <ExtLink
            key={r.label + r.title}
            href={r.href}
            className="group flex items-center gap-5 border-b border-rule py-4 hover:text-forest [&>span:nth-child(2)]:group-hover:text-forest"
          >
            {inner}
          </ExtLink>
        ) : (
          <div key={r.label + r.title} className="flex items-center gap-5 border-b border-rule py-4">
            {inner}
          </div>
        );
      })}
    </div>
  );
}
