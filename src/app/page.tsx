import { HeroCarousel } from "@/components/HeroCarousel";
import { ServiceCard } from "@/components/ServiceCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { OURS_LINKS, PRODUCT_LINKS, type NavLink } from "@/data/site";

const SLIDES = [
  { src: "/img/carousel-1.jpg", alt: "Marrow Seeds farm" },
  { src: "/img/carousel-2.jpg", alt: "Crop field" },
  { src: "/img/carousel-3.jpg", alt: "Seed research" },
];

const readMore = (href: string): NavLink[] => [{ label: "Read More", href }];

const SECTIONS: {
  title: string;
  cards: { title: string; image: string; links: NavLink[] }[];
}[] = [
  {
    title: "The Pillars",
    cards: [
      { title: "About", image: "/img/Final4.jpg", links: readMore("/about/") },
      { title: "Our", image: "/img/5.jpg", links: OURS_LINKS },
    ],
  },
  {
    title: "We offers",
    cards: [
      { title: "Products", image: "/img/N6.jpg", links: PRODUCT_LINKS },
      { title: "Research", image: "/img/7.jpg", links: readMore("/research/") },
    ],
  },
  {
    title: "Future with Nature",
    cards: [{ title: "NFF", image: "/img/20250104_075818.jpg", links: readMore("/nff/") }],
  },
];

export default function HomePage() {
  return (
    <>
      <HeroCarousel slides={SLIDES} />
      {SECTIONS.map((section) => (
        <div key={section.title} className="container-fluid service py-5">
          <div className="container py-5">
            <Reveal delay="0.2s">
              <SectionTitle>{section.title}</SectionTitle>
            </Reveal>
            <div className="row g-4 justify-content-center">
              {section.cards.map((card) => (
                <ServiceCard key={card.title} {...card} />
              ))}
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
