import type { Metadata } from "next";
import { PageHeading } from "@/components/ui";
import { ArtifactGrid } from "@/components/lab/artifact-card";
import { environments } from "@/data/lab";

export const metadata: Metadata = {
  title: "Environments",
  description: "Simulators and task worlds with locked seeds and verifiers written in code.",
};

export default function EnvironmentsPage() {
  return (
    <>
      <PageHeading
        crumbs={[{ label: "Lab", href: "/lab" }, { label: "Environments" }]}
        title="Environments"
        lede="Simulators and task worlds with locked seeds and verifiers written in code. Each one ships its observation and action schema, reward, and a held-out split."
        aside={`${environments.length} environments`}
      />
      <ArtifactGrid items={environments} />
    </>
  );
}
