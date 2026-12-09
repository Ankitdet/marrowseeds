import type { MetadataRoute } from "next";
import { OURS } from "@/data/pages";
import { PRODUCTS } from "@/data/products";
import { SITE } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about/",
    "/research/",
    "/nff/",
    "/contact-us/",
    ...Object.keys(OURS).map((slug) => `/ours/${slug}/`),
    ...PRODUCTS.map((p) => `/products/${p.slug}/`),
  ];
  return paths.map((path) => ({ url: `${SITE.url}${path}` }));
}
