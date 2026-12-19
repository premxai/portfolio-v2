import { site } from "@/data/site";

const links = [
  { label: "GitHub", href: site.social.github },
  { label: "Hugging Face", href: site.social.huggingface },
  { label: "LinkedIn", href: site.social.linkedin },
  { label: "X", href: site.social.x },
  { label: "Email", href: `mailto:${site.email}` },
];

export function SiteFooter() {
  return (
    <footer className="container-page mt-auto">
      <div className="flex flex-col gap-3 border-t border-rule py-6 md:h-[60px] md:flex-row md:items-center md:justify-between md:py-0">
        <ul className="order-1 md:order-2 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="link-quiet text-ink"
              >
                {l.label} ↗
              </a>
            </li>
          ))}
        </ul>
        <p className="order-2 md:order-1 text-[14px] text-muted">
          © 2026 {site.name} · {site.domain}
        </p>
      </div>
    </footer>
  );
}
