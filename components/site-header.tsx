"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Mail, Menu, X } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { cn } from "@/lib/cn";
import { site } from "@/data/site";
import { labSections } from "@/data/lab";

const primary = [
  { href: "/projects", label: "Projects" },
  { href: "/writing", label: "Writing" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Résumé" },
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(href + "/");
}

export function SiteHeader() {
  const pathname = usePathname();
  const [labOpen, setLabOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const labRef = useRef<HTMLDivElement>(null);
  const labButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Close menus on navigation.
  useEffect(() => {
    setLabOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  // Lab disclosure: close on outside click and Escape.
  useEffect(() => {
    if (!labOpen) return;
    const onDown = (e: MouseEvent) => {
      if (labRef.current && !labRef.current.contains(e.target as Node)) setLabOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLabOpen(false);
        labButton.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [labOpen]);

  // Mobile menu: lock scroll, close on Escape.
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const labActive = isActive(pathname, "/lab");

  return (
    <header className="relative z-40 bg-paper">
      <div className="container-page">
        <div className="flex h-[60px] md:h-16 items-center justify-between border-b border-rule">
          <Link
            href="/"
            className="font-serif text-[23px] md:text-[24px] font-semibold tracking-[-0.03em] leading-none text-ink"
            aria-label="premxai, home"
          >
            premxai<span className="text-forest">.</span>
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
            <div ref={labRef} className="relative">
              <button
                ref={labButton}
                type="button"
                aria-expanded={labOpen}
                aria-controls="lab-menu"
                onClick={() => setLabOpen((v) => !v)}
                className={cn(
                  "inline-flex items-center gap-1 text-[15px] leading-5 underline-offset-[6px] link-quiet",
                  labActive ? "text-forest underline decoration-1" : "text-ink",
                )}
              >
                Lab
                <ChevronDown
                  aria-hidden
                  className={cn("size-3.5 transition-transform", labOpen && "rotate-180")}
                />
              </button>
              {labOpen && (
                <div
                  id="lab-menu"
                  className="absolute left-1/2 top-[calc(100%+18px)] w-[340px] -translate-x-1/2 rounded-xl border border-rule-strong bg-card p-2 shadow-[0_12px_32px_-18px_rgba(23,28,25,0.35)]"
                >
                  <Link
                    href="/lab"
                    className="flex flex-col gap-0.5 rounded-lg px-4 py-3 hover:bg-surface"
                    aria-current={pathname === "/lab" ? "page" : undefined}
                  >
                    <span className="text-[16px] text-ink">Lab overview</span>
                    <span className="text-[14px] text-muted">All research artifacts in one log</span>
                  </Link>
                  <div className="my-1 border-t border-rule" />
                  {labSections.map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      className="flex flex-col gap-0.5 rounded-lg px-4 py-3 hover:bg-surface"
                      aria-current={isActive(pathname, s.href) ? "page" : undefined}
                    >
                      <span className="text-[16px] text-ink">{s.title}</span>
                      <span className="text-[14px] text-muted">{s.description}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
            {primary.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "text-[15px] leading-5 underline-offset-[6px] link-quiet",
                    active ? "text-forest underline decoration-1" : "text-ink",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <span aria-hidden className="h-[22px] w-px bg-rule" />
            <div className="flex items-center gap-4">
              <a
                href={site.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-ink link-quiet"
              >
                <SiGithub className="size-[18px]" />
              </a>
              <a href={`mailto:${site.email}`} aria-label="Email" className="text-ink link-quiet">
                <Mail className="size-[19px]" strokeWidth={1.6} />
              </a>
            </div>
          </nav>

          {/* Mobile menu button */}
          <button
            ref={menuButton}
            type="button"
            className={cn(
              "md:hidden inline-flex h-10 items-center gap-2 rounded-full pl-3.5 pr-3 text-[15px]",
              mobileOpen
                ? "bg-ink text-card"
                : "border border-rule-strong text-ink",
            )}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? "Close" : "Menu"}
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="md:hidden fixed inset-x-0 top-[60px] bottom-0 z-40 overflow-y-auto bg-paper"
        >
          <nav aria-label="Mobile" className="container-page flex min-h-full flex-col pt-4">
            <div className="border-b border-rule py-[18px]">
              <Link
                href="/lab"
                className={cn(
                  "text-[34px] font-medium tracking-[-0.02em] leading-10",
                  labActive ? "text-forest" : "text-ink",
                )}
              >
                Lab
              </Link>
              <div className="mt-3 flex flex-col gap-2.5 border-l border-forest pl-4">
                {labSections.map((s) => (
                  <Link key={s.href} href={s.href} className="text-[18px] leading-6 text-ink">
                    {s.title}
                  </Link>
                ))}
              </div>
            </div>
            {primary.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "border-b border-rule py-[18px] text-[34px] font-medium tracking-[-0.02em] leading-10",
                  isActive(pathname, item.href) ? "text-forest" : "text-ink",
                )}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 py-7 text-[15px]">
              <a href={site.social.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              <a href={site.social.huggingface} target="_blank" rel="noopener noreferrer">Hugging Face ↗</a>
              <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              <a href={`mailto:${site.email}`}>Email ↗</a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
