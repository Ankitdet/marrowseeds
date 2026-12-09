import type { Metadata } from "next";
import { ContentSections } from "@/components/ContentSections";
import { PageBanner } from "@/components/ui/PageBanner";
import { ABOUT } from "@/data/pages";

export const metadata: Metadata = {
  title: ABOUT.title,
  description: ABOUT.description,
};

export default function AboutPage() {
  return (
    <>
      <PageBanner title={ABOUT.title} />
      <ContentSections page={ABOUT} />
    </>
  );
}
