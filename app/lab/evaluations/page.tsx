import type { Metadata } from "next";
import { PageHeading } from "@/components/ui";
import { ArtifactGrid } from "@/components/lab/artifact-card";
import { evaluations } from "@/data/lab";

export const metadata: Metadata = {
  title: "Evaluations",
  description: "Held-out suites, benchmarks and model comparisons with frozen splits and code graders.",
};

export default function EvaluationsPage() {
  return (
    <>
      <PageHeading
        crumbs={[{ label: "Lab", href: "/lab" }, { label: "Evaluations" }]}
        title="Evaluations"
        lede="Held-out suites, benchmarks and model comparisons. Splits are frozen before any learning starts, graders are code wherever possible, and failure modes sit next to the score."
        aside={`${evaluations.length} suites`}
      />
      <ArtifactGrid items={evaluations} />
    </>
  );
}
