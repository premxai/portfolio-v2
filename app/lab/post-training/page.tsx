import type { Metadata } from "next";
import { PageHeading } from "@/components/ui";
import { ArtifactCard, OpenSlotCard } from "@/components/lab/artifact-card";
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
        <div className="grid gap-x-10 gap-y-14 py-10 md:grid-cols-2 md:py-12">
          {runs.map((r, i) => (
            <ArtifactCard key={r.slug} artifact={r} priority={i < 2} />
          ))}
          <OpenSlotCard />
        </div>
      </div>
    </>
  );
}
