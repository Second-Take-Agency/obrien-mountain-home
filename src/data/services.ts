export interface Service {
  id: string;
  title: string;
  slug: string;
  description: string;
  longDescription: string;
  icon: string;
  image: string;
}

export const services: Service[] = [
  {
    id: "fire-hardening",
    title: "Fire Hardening",
    slug: "fire-hardening",
    description: "Protect vulnerable parts of your home from embers, vents, decks, and underfloor exposure with practical fire-hardening upgrades.",
    longDescription: "Practical wildfire-defense upgrades for Northern California homes, including ember-resistant vents, Vulcan vents, deck and underfloor protection, and other vulnerable exterior areas.",
    icon: "ShieldCheck",
    image: "/images/site/7110ee51.webp"
  },
  {
    id: "decking",
    title: "Custom Decks",
    slug: "decking",
    description: "Build or replace a deck with durable, beautiful materials designed for Northern California weather, sun, and long-term use.",
    longDescription: "Beautiful, durable decks built for Northern California weather, mountain views, family gatherings, and long-term outdoor living.",
    icon: "Hammer",
    image: "/images/site/b0779543.webp"
  },
  {
    id: "residential-siding",
    title: "Residential Siding",
    slug: "residential-siding",
    description: "Upgrade your exterior with siding that improves curb appeal, protection, and durability without constant maintenance.",
    longDescription: "Siding installation and repair that improves curb appeal, protects your home, and gives you a stronger exterior built for Northern California.",
    icon: "Home",
    image: "/images/site/317434ae.webp"
  },
  {
    id: "commercial-siding",
    title: "Commercial Siding",
    slug: "commercial-siding",
    description: "Reliable siding installation and repair for commercial buildings, property managers, general contractors, and facilities.",
    longDescription: "Reliable commercial siding installation and repair for general contractors, property managers, facility managers, and commercial property owners.",
    icon: "Building2",
    image: "/images/site/b113ac2c.webp"
  }
];
