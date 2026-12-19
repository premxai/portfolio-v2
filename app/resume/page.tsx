import type { Metadata } from "next";
import { Download } from "lucide-react";
import { PageHeading } from "@/components/ui";
import { Credentials, ExperienceTable } from "@/components/profile";
import { PrintButton } from "@/components/print-button";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Résumé",
  description: "Experience, skills and education of Prem Babu Kanaparthi, AI/ML engineer.",
};

const skills = [
  {
    title: "LLM & retrieval",
    items: ["LLM APIs", "AI agents", "RAG", "MCP", "LLM evaluation", "FAISS", "BM25", "Qdrant", "Meilisearch"],
  },
  {
    title: "Machine learning",
    items: ["PyTorch", "scikit-learn", "XGBoost", "model evaluation", "statistical analysis", "feature engineering", "drift monitoring"],
  },
  {
    title: "Systems & cloud",
    items: ["Python", "TypeScript", "Rust", "SQL", "FastAPI", "PostgreSQL", "Redis", "AWS Bedrock", "SageMaker", "Docker", "Kubernetes", "MLflow"],
  },
];

export default function ResumePage() {
  return (
    <>
      <PageHeading
        rule={false}
        crumbs={[{ label: `${site.name} · AI/ML engineer` }]}
        title="Résumé"
        lede="AI/ML engineer building reliable systems across LLMs, inference, agents and evaluation, now focused on RL environments, post-training and verifiable evals."
        aside="Updated Dec 2026"
      />
      <div className="container-page pb-20">
        <div className="flex flex-wrap items-center gap-3 pb-14 print:hidden">
          <a href={site.resumeHref} download className="btn-primary">
            <Download aria-hidden className="size-4" /> Download PDF
          </a>
          <PrintButton />
          <span className="font-mono text-[11px] text-muted">Same content as /resume.pdf, accessible text</span>
        </div>

        <div className="pb-16">
          <ExperienceTable />
        </div>

        <section aria-labelledby="skills-title" className="pb-16">
          <h2 id="skills-title" className="eyebrow border-b border-ink pb-3">Skills</h2>
          <div className="grid gap-8 pt-6 md:grid-cols-3">
            {skills.map((s) => (
              <div key={s.title}>
                <h3 className="t-h4 font-medium">{s.title}</h3>
                <p className="mt-2 text-[16px] leading-[25px] text-ink">{s.items.join(" · ")}</p>
              </div>
            ))}
          </div>
        </section>

        <Credentials />
      </div>
    </>
  );
}
