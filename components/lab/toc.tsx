"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * "On this page" list for detail pages. Highlights the section being read:
 * the last section whose heading has passed the upper third of the viewport.
 */
export function Toc({ items }: { items: { id: string; title: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => el !== null);
    if (els.length === 0) return;

    const update = () => {
      const line = window.innerHeight * 0.33;
      let current = els[0].id;
      for (const el of els) {
        if (el.getBoundingClientRect().top <= line) current = el.id;
      }
      // At the very bottom the last section may never reach the line.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = els[els.length - 1].id;
      }
      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  return (
    <nav aria-label="On this page" className="hidden w-[220px] shrink-0 lg:block">
      <div className="sticky top-8 flex flex-col">
        <p className="eyebrow border-b border-ink pb-3">On this page</p>
        {items.map((s) => {
          const isActive = s.id === active;
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              aria-current={isActive ? "location" : undefined}
              className={cn(
                "relative border-b border-rule py-3 text-[16px] leading-5 transition-colors link-quiet",
                isActive ? "text-forest" : "text-muted hover:text-ink",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "absolute top-1/2 -left-4 size-1.5 -translate-y-1/2 rounded-full bg-forest transition-opacity",
                  isActive ? "opacity-100" : "opacity-0",
                )}
              />
              {s.title}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
