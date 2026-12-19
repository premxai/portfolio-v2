import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArtifactDetail } from "@/components/lab/artifact-detail";
import { environments } from "@/data/lab";

export const dynamicParams = false;

export function generateStaticParams() {
  return environments.filter((a) => a.detail).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = environments.find((x) => x.slug === slug);
  if (!a) return {};
  return { title: a.title, description: a.detail?.lede ?? a.summary };
}

const crumbs: Record<string, string> = { "59-4": "59.4", autofab: "AutoFab" };

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = environments.find((x) => x.slug === slug);
  if (!a?.detail) notFound();
  return <ArtifactDetail artifact={a} crumb={crumbs[slug] ?? a.title} />;
}
