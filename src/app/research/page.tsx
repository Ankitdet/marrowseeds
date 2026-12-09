import type { Metadata } from "next";
import { ContentSections } from "@/components/ContentSections";
import { PageBanner } from "@/components/ui/PageBanner";
import { RESEARCH } from "@/data/pages";

export const metadata: Metadata = {
  title: RESEARCH.title,
  description: RESEARCH.description,
};

export default function ResearchPage() {
  return (
    <>
      <PageBanner title={RESEARCH.title} />
      <ContentSections page={RESEARCH} />
    </>
  );
}
