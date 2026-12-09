export const SITE = {
  name: "Marrow Seeds LLP",
  shortName: "MarrowSeeds",
  url: "https://marrowseeds.com",
  description:
    "Marrow Seeds LLP — research-driven seed company developing climate-resilient, region-based castor, sesame, guar and pearl millet cultivars.",
  address:
    "THE LANDMARK, C 406, opp. KANSAR HOTEL, Kudasan, Gandhinagar, Gujarat 382421",
  phone: "+91-8849623489",
  email: "info@marrowseeds.com",
  formEndpoint: "https://formspree.io/f/xpwpvnqz",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.615393283463!2d72.6269822!3d23.1764052!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395c2b354d7d8f09%3A0x29d5cf88f7246c33!2sMARROW%20SEEDS%20LLP!5e0!3m2!1sen!2sin!4v1713612275861!5m2!1sen!2sin",
} as const;

export type NavLink = { label: string; href: string };
export type NavItem = NavLink & { children?: NavLink[] };

export const OURS_LINKS: NavLink[] = [
  { label: "Believes", href: "/ours/believes/" },
  { label: "Roots", href: "/ours/roots/" },
  { label: "Interest", href: "/ours/interest/" },
];

export const PRODUCT_LINKS: NavLink[] = [
  { label: "Castor", href: "/products/castor/" },
  { label: "Other", href: "/products/other/" },
];

export const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Our", href: "#", children: OURS_LINKS },
  { label: "Products", href: "#", children: PRODUCT_LINKS },
  { label: "Research", href: "/research/" },
  { label: "NFF", href: "/nff/" },
  { label: "Contact Us", href: "/contact-us/" },
];

export const FOOTER_LINKS: NavLink[] = [
  { label: "About", href: "/about/" },
  { label: "Our", href: OURS_LINKS[0].href },
  { label: "Products", href: PRODUCT_LINKS[0].href },
  { label: "Research", href: "/research/" },
  { label: "NFF", href: "/nff/" },
  { label: "Contact Us", href: "/contact-us/" },
];
