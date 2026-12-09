export type Spec = { label: string; value: string };

export type Variety = {
  name: string;
  adaptability: Spec[];
  agronomy: Spec[];
  characteristics: Spec[];
};

export type Product = {
  slug: string;
  title: string;
  description: string;
  varieties: Variety[];
  comingSoon?: string;
};

const YIELD_NOTE = "(1 ha = 10,000 m²)";
const TILLAGE = "Should be done time to time for best output";

export const PRODUCTS: Product[] = [
  {
    slug: "castor",
    title: "Castor",
    description:
      "VK 2, VK 24 and VK 56 castor hybrid seeds — adaptability, agronomy and characteristics.",
    varieties: [
      {
        name: "VK 2 CASTOR HYBRID SEEDS",
        adaptability: [
          { label: "Region", value: "Arid and Semi-arid Region" },
          { label: "Soil", value: "Sandy Loam and Light Alluvial" },
          { label: "Water Requirements", value: "Limited times or non-irrigated" },
        ],
        agronomy: [
          { label: "Minimum Distance Between Plants", value: "3 ft" },
          { label: "Minimum Distance Between Rows", value: "4 ft" },
        ],
        characteristics: [
          { label: "Stem", value: "Greenish-white" },
          { label: "Branching", value: "Staggered, more branching" },
          { label: "Spike", value: "Compact with non-shattering effect" },
          { label: "Wilt Resistance", value: "Present" },
          { label: "Yield Potential", value: `4000-5000 kg/ha ${YIELD_NOTE}` },
          { label: "Maturity Days", value: "180-200" },
          { label: "Oil Content", value: "45-50%" },
        ],
      },
      {
        name: "VK 24 CASTOR HYBRID SEEDS",
        adaptability: [
          { label: "Region", value: "Arid, Semi-arid region and Humid" },
          { label: "Soil", value: "Sandy loam, alluvial and medium black fertile" },
          { label: "Water Requirements", value: "At proper stages of life span" },
        ],
        agronomy: [
          { label: "Minimum Distance Between Plants", value: "4 ft" },
          { label: "Minimum Distance Between Rows", value: "6 ft" },
          { label: "Tillage", value: TILLAGE },
        ],
        characteristics: [
          { label: "Stem", value: "Greenish-white" },
          { label: "Branching Pattern", value: "Staggered, long & more branching" },
          {
            label: "Spike",
            value: "Very long, compact with heat resistance and non-shattering effect",
          },
          { label: "Wilt Resistance", value: "Present" },
          { label: "Yield Potential", value: `5000-6000 kg/ha ${YIELD_NOTE}` },
          { label: "Maturity Days", value: "200-220" },
          { label: "Oil Content", value: "48-52%" },
        ],
      },
      {
        name: "VK 56 CASTOR HYBRID SEEDS",
        adaptability: [
          { label: "Region", value: "Semi-arid and Humid" },
          { label: "Soil", value: "Sandy loam and medium black" },
          { label: "Water Requirements", value: "At proper stages of life span" },
        ],
        agronomy: [
          { label: "Minimum Distance Between Plants", value: "4 ft" },
          { label: "Minimum Distance Between Rows", value: "5 ft" },
          { label: "Tillage", value: TILLAGE },
        ],
        characteristics: [
          { label: "Stem", value: "Red mahogany" },
          { label: "Branching Pattern", value: "Profuse branching" },
          { label: "Spike", value: "Semi-compact with various numbers of branches" },
          { label: "Wilt Resistance", value: "Present" },
          { label: "Yield Potential", value: `4500-5500 kg/ha ${YIELD_NOTE}` },
          { label: "Maturity Days", value: "180-200" },
          { label: "Oil Content", value: "45-50%" },
        ],
      },
    ],
  },
  {
    slug: "other",
    title: "Other",
    description: "Other Marrow Seeds products are coming soon.",
    varieties: [],
    comingSoon: "Other Products are coming soon",
  },
];

export const getProduct = (slug: string) =>
  PRODUCTS.find((p) => p.slug === slug);
