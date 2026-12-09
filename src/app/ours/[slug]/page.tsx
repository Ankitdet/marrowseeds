import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentSections } from "@/components/ContentSections";
import { PageBanner } from "@/components/ui/PageBanner";
import { OURS } from "@/data/pages";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return Object.keys(OURS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const page = OURS[(await params).slug];
  return page ? { title: page.title, description: page.description } : {};
}

export default async function OursPage({ params }: { params: Promise<Params> }) {
  const page = OURS[(await params).slug];
  if (!page) notFound();

  return (
    <>
      <PageBanner title={page.title} trail={page.trail} />
      <ContentSections page={page} />
    </>
  );
}
