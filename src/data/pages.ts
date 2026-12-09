export type ContentSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  emphasis?: boolean;
};

export type PageContent = {
  title: string;
  description: string;
  /** Breadcrumb trail between "Home" and the current page. */
  trail?: string[];
  align: "center" | "start";
  sections: ContentSection[];
};

export const ABOUT: PageContent = {
  title: "About",
  description:
    "Marrow Seeds LLP maintains a large germplasm collection and delivers quality-specific, climate-resilient products for the farming community.",
  align: "center",
  sections: [
    {
      heading: "Company",
      paragraphs: [
        "MSL holds a large collection of crop seeds (germplasm) used to drive its research and development. The team actively works to protect and maintain the purity of these different crop lines. Along with increasing overall crop yields, MSL focuses closely on improving specific quality traits to create better, more valuable crops.",
      ],
    },
    {
      heading: "Mission",
      paragraphs: [
        "We deliver QUALITY SPECIFIC products engineered to maximize value and profitability for the farming community.",
      ],
    },
    {
      heading: "Vision",
      paragraphs: [
        "We provide climate-resilient and premium products that support sustainable farming practices, ensuring future-proof growth for agricultural producers and industrial partners alike.",
      ],
    },
    {
      heading: "Target",
      paragraphs: [
        "Empowering growers and partners through sustainable solutions that foster long-term economic viability.",
      ],
    },
  ],
};

export const RESEARCH: PageContent = {
  title: "Research",
  description:
    "Marrow Seeds research philosophy, ongoing work and achievements in castor, sesame, guar and pearl millet.",
  align: "start",
  sections: [
    {
      heading: "Philosophy",
      paragraphs: ["We operate under the firm conviction that societal needs must always take precedence over individual wants."],
    },
    {
      heading: "Ongoing work",
      list: [
        "To develop region-based products",
        "To develop climate-resilient products",
        "To develop new products that fit the agronomy of a particular area",
        "To develop quality trait-based products",
      ],
    },
    {
      heading: "Achievements",
      paragraphs: ["Castor, Sesame, Guar & Pearl Millets"],
      emphasis: true,
    },
  ],
};

export const OURS: Record<string, PageContent> = {
  believes: {
    title: "Believes",
    description:
      "What Marrow Seeds believes: agriculture blends science and craftsmanship, and the cultivator comes first.",
    trail: ["Ours"],
    align: "center",
    sections: [
      {
        heading: "BELIEVES",
        paragraphs: [
          "We view agriculture as a harmonious blend of scientific innovation and human craftsmanship. Honoring the profound dedication of agricultural professionals and the resources of nature, we place the growth and success of the cultivator at the center of everything we do.",
        ],
      },
    ],
  },
  roots: {
    title: "Roots",
    description:
      "Meet the founders and plant breeders of Marrow Seeds LLP, Bachubhai Kundaria and Vishal Kundaria.",
    trail: ["Ours"],
    align: "center",
    sections: [
      {
        heading: "ROOTS",
        paragraphs: [
          "Mr. Bachubhai Kundaria is the co-founder and Lead Plant Breeder of Marrow Seeds LLP (MSL), where he actively directs the company’s core agricultural operations. A distinguished industry veteran, Mr. Kundaria previously served as the Joint Director of Agriculture for the Government of Gujarat. Over a prolific career spanning more than 30 years in the seed sector, he has held pivotal managerial roles within key regulatory and developmental bodies, including the state seed certification agency, the Seed Corporation, and the Department of Agriculture.",
          "Renowned for his deep expertise in seed legislation, Mr. Kundaria has actively contributed to both state and central government initiatives, shaping and amending agricultural policies aimed at societal advancement. He holds an M.Sc. in Agriculture, specializing in Genetics & Plant Breeding from Junagadh, Gujarat. His extensive research and development portfolio encompasses oil seeds, cereals, pulses, and cash crops, providing MSL with unparalleled technical and strategic leadership.",
          "Mr. Vishal Kundaria is the founder and Lead Plant Breeder of Marrow Seeds LLP (MSL), where he directs the strategic planning and execution of the company's research trials. An accomplished researcher with a deep understanding of evolving agricultural demands, Mr. Kundaria brings extensive expertise in research trials, data analysis, and academic instruction.",
          "Prior to founding MSL, he served in high-impact roles as a Research Associate and Senior Research Fellow at the university level. Driven by a keen focus on addressing the practical needs of the agricultural sector, he leverages his strong technical background to advance corporate innovation. Mr. Kundaria holds an M.Sc. in Agriculture, specializing in Genetics & Plant Breeding from Anand Agricultural University.",
        ],
      },
    ],
  },
  interest: {
    title: "Interest",
    description:
      "Advanced research and premium seed development, delivering customized, high-quality agricultural solutions.",
    trail: ["Ours"],
    align: "center",
    sections: [
      {
        heading: "INTEREST",
        paragraphs: [
          "Combining advanced research with premium seed development, we deliver customized, high-quality agricultural solutions. Together, we are building a more sustainable and prosperous future.",
        ],
      },
    ],
  },
};

export type NffItem = { icon?: string; label?: string; text: string };

export type NffBlock =
  | { type: "text"; heading?: string; text: string; strongTail?: string }
  | { type: "list"; heading: string; items: NffItem[]; ordered?: boolean; intro?: string };

export const NFF_TITLE = "NFF";
export const NFF_SUBTITLE = "Nature First by Farmers (NFF)";
export const NFF_TAGLINE = "Restoring the future of agriculture, from the ground up.";
export const NFF_DESCRIPTION =
  "Nature First by Farmers (NFF): restoring the future of agriculture with cultivars that thrive on natural resources alone.";

export const NFF_BLOCKS: NffBlock[] = [
  {
    type: "text",
    heading: "The Challenge: The Crisis of Artificial Agriculture",
    text: "Modern agriculture relies heavily on crop cultivars bred to thrive exclusively on synthetic inputs and chemical fertilizers. This artificial system creates a destructive loop: crops require ever-increasing amounts of harmful chemicals to yield results, ultimately degrading our soil, inflating production costs, and compromising human health.",
  },
  {
    type: "text",
    text: "To break this cycle, we must shift our paradigm. The future of farming depends on developing natural resource-responsive cultivars designed to flourish using only what nature provides.",
  },
  {
    type: "text",
    heading: "The NFF Solution: What are NFF Cultivars?",
    text: "NFF Cultivars are advanced, sustainably bred crop varieties engineered to maximize yields using only natural resources—including sunlight, native soil biology, rain, and organic bio-resources. By eliminating reliance on synthetic chemicals, NFF cultivars harmonize high-productivity farming with ecological preservation.",
  },
  {
    type: "text",
    heading: "Why Choose NFF Cultivars?",
    text: "NFF Cultivars represent the definitive first step toward neutralizing man-made environmental disruption. By transitioning to nature-responsive genetics, we directly restore soil vitality and protect human health at every stage of the food supply chain.",
  },
  {
    type: "list",
    heading: "Core Benefits of the NFF Ecosystem",
    items: [
      { icon: "📉", label: "Drastic Cost Reduction", text: "Lowers overhead expenses by eliminating the need for expensive chemical fertilizers and synthetic pesticides." },
      { icon: "📈", label: "Higher Profit Margins", text: "Empowers farmers with better financial returns through reduced input costs and premium-quality yields." },
      { icon: "🌱", label: "Soil Regeneration", text: "Continuously builds and maintains organic matter, restoring the soil's natural fertility and microbiome." },
      { icon: "🔄", label: "Sustainable Ecosystems", text: "Creates a self-sustaining agricultural environment that works in harmony with local biodiversity." },
      { icon: "🍏", label: "Enhanced Human Health", text: "Delivers cleaner, nutrient-dense food by completely minimizing exposure to harmful chemical residues." },
    ],
  },
  {
    type: "list",
    heading: "Navigating the Hurdles",
    intro: "Building a completely natural agricultural ecosystem is a visionary challenge that comes with distinct hurdles:",
    items: [
      { label: "Resource Intensive", text: "Developing robust NFF cultivars requires a significant investment of time, rigorous scientific labor, and capital." },
      { label: "A Long-Term Commitment", text: "It is a precise, multi-generational process that demands unwavering ethical standards, shared passion, and a forward-thinking mindset from everyone involved." },
    ],
  },
  {
    type: "list",
    heading: "Our Strategic Roadmap to Success",
    intro: "We overcome these challenges through structured, community-driven operational models:",
    ordered: true,
    items: [
      { label: "Decentralized Research Clusters", text: "Establishing regional, community-based research farms to develop and test cultivars tailored to specific local climates and soil profiles." },
      { label: "Crop-Specific Innovation", text: "Creating specialized research hubs dedicated to perfecting single crop varieties, ensuring maximum efficiency and genetic stability." },
      { label: "Mentorship & Institutional Backing", text: "Partnering with mission-driven non-profits, visionary mentors, and dedicated funding bodies to secure the financial backing and elite technical expertise required to scale." },
    ],
  },
  {
    type: "text",
    heading: "Join the Movement",
    text: "The journey toward truly sustainable agriculture requires collective action. The time to begin is now. Whether you are a researcher, a farmer, or an investor, let’s build a resilient, nature-first future together.",
  },
];
