import type { Metadata } from "next";
import { PageHeading } from "@/components/ui";
import { SectionCards } from "@/components/lab/section-cards";
import { LabLog } from "@/components/lab/lab-log";
import { labLog } from "@/data/lab";

export const metadata: Metadata = {
  title: "Lab",
  description:
    "RL environments, post-training runs and evaluation suites. Every artifact links its environment, run and evaluation.",
};

export default function LabPage() {
  return (
    <>
      <PageHeading
        rule={false}
        crumbs={[{ label: "Research artifacts" }]}
        title="Lab"
        lede="Where models learn, get trained, and get measured. Every artifact links its environment, run and evaluation, with the numbers I can actually reproduce."
        aside="Updated Dec 2026"
      />
      <div className="container-page">
        <div className="pb-16">
          <SectionCards priority />
        </div>
        <div className="pb-20">
          <LabLog items={labLog} />
        </div>
      </div>
    </>
  );
}
