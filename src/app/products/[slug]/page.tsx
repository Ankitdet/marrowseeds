import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/ui/Reveal";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { VarietyExplorer } from "@/components/VarietyExplorer";
import { PRODUCTS, getProduct } from "@/data/products";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const product = getProduct((await params).slug);
  return product ? { title: product.title, description: product.description } : {};
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  return (
    <>
      <PageBanner title={product.title} trail={["Products"]} />
      <div className="container-fluid service py-5">
        <div className="container py-5">
          {product.comingSoon && (
            <Reveal delay="0.2s">
              <SectionTitle>{product.comingSoon}</SectionTitle>
            </Reveal>
          )}
          {product.varieties.length > 0 && (
            <Reveal delay="0.2s">
              <VarietyExplorer varieties={product.varieties} />
            </Reveal>
          )}
        </div>
      </div>
    </>
  );
}
