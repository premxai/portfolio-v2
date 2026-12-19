import type { Metadata } from "next";
import { PageHeading } from "@/components/ui";
import { ArtifactCard, OpenSlotCard, artifactGridClass } from "@/components/lab/artifact-card";
import { runs } from "@/data/lab";

export const metadata: Metadata = {
  title: "Post-training",
  description:
    "Supervised fine-tuning, RL from verifiable rewards, and harness-level learning, each reported baseline → tuned on the same split.",
};

export default function PostTrainingPage() {
  return (
    <>
      <PageHeading
        crumbs={[{ label: "Lab", href: "/lab" }, { label: "Post-training" }]}
        title="Post-training"
        lede="Supervised fine-tuning, RL from verifiable rewards, and harness-level learning. Every run reports its base model, data, compute and baseline → tuned on the same split."
        aside={`${runs.length} runs`}
      />
      <div className="container-page">
        <div className={artifactGridClass}>
          {runs.map((r, i) => (
            <ArtifactCard key={r.slug} artifact={r} priority={i < 3} />
          ))}
          <OpenSlotCard />
        </div>
      </div>
    </>
  );
}
