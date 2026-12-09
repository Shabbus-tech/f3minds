export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  deliverables: string[];
};

export const services: Service[] = [
  {
    slug: "brand-strategy",
    title: "Brand Strategy",
    short: "Positioning, messaging and identity that people remember.",
    description:
      "We find the gap your brand can own, then build the story, voice and visual system that makes it obvious to your audience.",
    deliverables: ["Market & audience research", "Positioning & messaging", "Visual identity systems", "Brand guidelines"],
  },
  {
    slug: "ai-video-ads",
    title: "AI Video & Ads",
    short: "Cinematic ads generated with Higgsfield, finished by humans.",
    description:
      "Product films, UGC-style ads and motion content produced in our Higgsfield-powered studio and edited by our team. Studio quality, in days.",
    deliverables: ["Image-to-video product films", "UGC-style ad creatives", "Motion graphics", "Ad variation packs for testing"],
  },
  {
    slug: "social-media",
    title: "Social Media",
    short: "Reels, shorts and carousels on a calendar that never slips.",
    description:
      "Platform-native content planned, produced and published every week, with creative tested and iterated based on what your audience actually watches.",
    deliverables: ["Content strategy & calendar", "Reels / Shorts / TikTok", "Community management", "Monthly insights"],
  },
  {
    slug: "performance-marketing",
    title: "Performance Marketing",
    short: "Paid media tied to clear goals and plain-language reports.",
    description:
      "Meta, Google and TikTok campaigns built around your numbers. We test creative fast, cut what doesn't work and scale what does.",
    deliverables: ["Paid social & search", "Creative testing frameworks", "Funnel & landing page CRO", "Live reporting dashboards"],
  },
  {
    slug: "content-production",
    title: "Content Production",
    short: "Product and lifestyle visuals without the shoot.",
    description:
      "Campaign imagery, product shots and lifestyle scenes generated with AI and art-directed by our team, at a fraction of a traditional shoot's cost.",
    deliverables: ["AI product photography", "Lifestyle & campaign imagery", "Retouching & compositing", "Asset libraries"],
  },
  {
    slug: "web-experiences",
    title: "Web Experiences",
    short: "Interactive sites that match the quality of your campaigns.",
    description:
      "Fast, motion-rich websites and landing pages with 3D, scroll storytelling and conversion built in from the first sketch.",
    deliverables: ["Interactive websites", "Landing pages", "3D & motion design", "Analytics setup"],
  },
];

export type Project = {
  slug: string;
  title: string;
  kind: "Website" | "Design";
  category: string;
  tags: string[];
  summary: string;
  /** Live site (websites) or Behance case study (design). */
  url?: string;
  /** Cover image. Websites fall back to a browser-frame card until /assets/work/<slug>.jpg exists. */
  image: string;
  colors: [string, string];
};

const be = (id: string) => `https://mir-s3-cdn-cf.behance.net/projects/404/${id}.jpg`;
const web = (slug: string) => `/assets/work/${slug}.jpg`;

export const projects: Project[] = [
  // ---------- Websites ----------
  { slug: "shopify-promo-hub", title: "Shopify Promo Hub", kind: "Website", category: "AI", tags: ["AI", "Shopify"], summary: "An AI-curated deal engine that surfaces the best offers across Shopify stores.", url: "https://shopifypromohub.com/", image: web("shopify-promo-hub"), colors: ["#c6ff3d", "#14321c"] },
  { slug: "stackyon", title: "Stackyon", kind: "Website", category: "AI", tags: ["AI", "SaaS"], summary: "An AI-native product site, with copy, flow and visuals shipped in a week.", url: "https://stackyon.com/", image: web("stackyon"), colors: ["#7b5cff", "#120a33"] },
  { slug: "freight-quote-center", title: "Freight Quote Center", kind: "Website", category: "WordPress", tags: ["WordPress", "Logistics"], summary: "A custom logistics quoting site: fast, indexable and built for conversion.", url: "https://www.freightquotecenter.com/", image: web("freight-quote-center"), colors: ["#5ec8ff", "#0b1f3a"] },
  { slug: "aun-fragrances", title: "AUN Fragrances", kind: "Website", category: "WooCommerce", tags: ["WooCommerce", "Luxury retail"], summary: "A luxury fragrance storefront on WooCommerce, polished and tuned for conversion.", url: "https://aunfragrances.com/", image: web("aun-fragrances"), colors: ["#e6c88a", "#2a1a0c"] },
  { slug: "amzur", title: "Amzur", kind: "Website", category: "WordPress", tags: ["WordPress", "Enterprise"], summary: "An enterprise services site rebuilt for speed and clarity.", url: "https://amzur.com/", image: web("amzur"), colors: ["#ff7a59", "#2b0f0a"] },
  { slug: "dorze-data", title: "Dorze Data", kind: "Website", category: "WordPress", tags: ["WordPress", "Consulting"], summary: "A data consultancy site with a corporate feel and a custom theme.", url: "https://dorzedata.com/", image: web("dorze-data"), colors: ["#3ddc97", "#0a2a1e"] },
  { slug: "croyant-tech", title: "Croyant Tech", kind: "Website", category: "WordPress", tags: ["WordPress", "IT services"], summary: "An IT services marketing site built from modular blocks.", url: "https://croyanttech.com/", image: web("croyant-tech"), colors: ["#4f8cff", "#0a1633"] },
  { slug: "tech-is-our-passion", title: "Tech is our Passion", kind: "Website", category: "WordPress", tags: ["WordPress", "Community"], summary: "A tech community site celebrating visionaries and innovators.", url: "https://techisourpassion.com/", image: web("tech-is-our-passion"), colors: ["#ff5f9e", "#2b0a1c"] },
  { slug: "ncs-london", title: "NCS London", kind: "Website", category: "WordPress", tags: ["WordPress", "Consulting"], summary: "A UK consultancy site with a bespoke WordPress build.", image: web("ncs-london"), colors: ["#f2e8cf", "#1d2b22"] },
  { slug: "chaitanya-saradhi", title: "Chaitanya Saradhi", kind: "Website", category: "WordPress", tags: ["WordPress", "Non-profit"], summary: "A non-profit site focused on empowering students in the digital age.", image: web("chaitanya-saradhi"), colors: ["#ffb347", "#3a1f05"] },
  { slug: "awareness-usa", title: "Awareness USA", kind: "Website", category: "WordPress", tags: ["WordPress", "Non-profit"], summary: "A tutoring non-profit site with a clear mission and strong calls to action.", image: web("awareness-usa"), colors: ["#5ec8ff", "#102a3a"] },

  // ---------- Design (Behance) ----------
  { slug: "zest", title: "Zest: Food in a Flash", kind: "Design", category: "UI/UX", tags: ["UI/UX", "Case study"], summary: "A food delivery app UI/UX case study.", url: "https://www.behance.net/gallery/249574257/Zest-Food-in-a-Flash-UIUX-Case-Study", image: be("cd5556249574257.Y3JvcCwxMTY5LDkxNSwyMyww"), colors: ["#ffb347", "#3a1f05"] },
  { slug: "snapmoney-agent-app", title: "SnapMoney Agent App", kind: "Design", category: "UI/UX", tags: ["Mobile app", "Fintech"], summary: "Mobile finance application design for SnapMoney agents.", url: "https://www.behance.net/gallery/249762765/SnapMoney-Agent-App-Mobile-Finance-Application-Design", image: be("24d257249762765.Y3JvcCwxMTY5LDkxNSwyMyww"), colors: ["#3ddc97", "#0a2a1e"] },
  { slug: "aun-extrait-de-parfum", title: "AUN Extrait de Parfum", kind: "Design", category: "Branding", tags: ["Packaging", "Social media"], summary: "Packaging and social media design for a luxury fragrance.", url: "https://www.behance.net/gallery/249664403/AUN-Extrait-de-Parfum-Packaging-Social-Media-Design", image: be("347e8a249664403.Y3JvcCwxMTY5LDkxNSwyMyww"), colors: ["#e6c88a", "#2a1a0c"] },
  { slug: "healora", title: "Healora", kind: "Design", category: "UI/UX", tags: ["Mobile app", "Healthcare"], summary: "Doctor appointment app UI/UX design.", url: "https://www.behance.net/gallery/249648355/Healora-Doctor-Appointment-App-UIUX-Design", image: be("251fcb249648355.Y3JvcCwzMDU5LDIzOTIsNTgzLDA"), colors: ["#5ec8ff", "#0b1f3a"] },
  { slug: "orbit", title: "Orbit", kind: "Design", category: "UI/UX", tags: ["Mobile app", "Travel"], summary: "The future of flight booking, as a mobile app.", url: "https://www.behance.net/gallery/248853125/Orbit-The-Future-of-Flight-Booking-Mobile-App", image: be("7a9b14248853125.Y3JvcCwxMTY5LDkxNSwyMCww"), colors: ["#7b5cff", "#120a33"] },
  { slug: "vedic-stone", title: "Vedic Stone", kind: "Design", category: "Web design", tags: ["Landing page", "Luxury"], summary: "A luxury architectural surfaces landing page.", url: "https://www.behance.net/gallery/248849751/Vedic-Stone-Luxury-Architectural-Surface-Landing-Page", image: be("f91dd1248849751.Y3JvcCwzODM1LDMwMDAsMzMyLDA"), colors: ["#c9b79c", "#2a2218"] },
  { slug: "snapmoney-landing", title: "SnapMoney Landing Page", kind: "Design", category: "Web design", tags: ["Landing page", "Fintech"], summary: "A fintech landing page experience.", url: "https://www.behance.net/gallery/248849029/SnapMoney-FinTech-Landing-Page-Experience", image: be("891c35248849029.Y3JvcCwzODM1LDMwMDAsMzMyLDA"), colors: ["#3ddc97", "#0a2a1e"] },
  { slug: "authentication-ui", title: "Authentication UI Concepts", kind: "Design", category: "UI/UX", tags: ["UI concepts"], summary: "A set of sign-in and sign-up interface concepts.", url: "https://www.behance.net/gallery/248847931/Authentication-UI-Design-Concepts", image: be("b3d4ac248847931.Y3JvcCwzODM1LDMwMDAsMzMyLDA"), colors: ["#4f8cff", "#0a1633"] },
  { slug: "digital-marketing-mockup", title: "Digital Marketing Mockup", kind: "Design", category: "Social media", tags: ["Mockup", "Marketing"], summary: "Mobile mockups for a digital marketing campaign.", url: "https://www.behance.net/gallery/187474943/Digitla-Marketing-Mobile-Mockup", image: be("ae225f187474943.Y3JvcCwyNDczLDE5MzQsMCw3ODk"), colors: ["#ff5f9e", "#2b0a1c"] },
  { slug: "o9-infra-logo", title: "o9 Infra Logo", kind: "Design", category: "Branding", tags: ["Logo"], summary: "Logo design for o9 Infra.", url: "https://www.behance.net/gallery/122325061/o9-Infra-Logo", image: be("577ca8122325061.Y3JvcCwxMzgwLDEwODAsMjcwLDA"), colors: ["#f2e8cf", "#1d2b22"] },
  { slug: "maruthi-logo", title: "Maruthi Logo", kind: "Design", category: "Branding", tags: ["Logo"], summary: "Logo design for Maruthi.", url: "https://www.behance.net/gallery/122324427/Maruthi-logo", image: be("cd01fd122324427.Y3JvcCwyMjM0LDE3NDgsMTIxLDA"), colors: ["#ff7a59", "#2b0f0a"] },
  { slug: "grocery-store-card", title: "Grocery Store Card", kind: "Design", category: "Print", tags: ["Card design"], summary: "Card design for a grocery store.", url: "https://www.behance.net/gallery/122319941/Grocery-Store-Card-Design", image: be("5948ae122319941.Y3JvcCw0MjcwLDMzNDAsMjUzLDA"), colors: ["#c6ff3d", "#14321c"] },
];

export const featuredProjects = ["zest", "shopify-promo-hub", "vedic-stone", "aun-fragrances", "orbit", "stackyon"]
  .map((s) => projects.find((p) => p.slug === s)!);

export const BEHANCE_URL = "https://www.behance.net/ferozshaik665e";
export const CONTACT_EMAIL = "contact@f3minds.com";

export const studioPrompts = [
  { label: "Product film", prompt: "Sleek sneaker floating mid-air, violet rim light, slow orbit camera", image: "/assets/hf/studio.jpg", colors: ["#7b5cff", "#c6ff3d"] },
  { label: "Fashion editorial", prompt: "Model in bold spring streetwear, coral and purple grade, magazine cover", image: "/assets/hf/work-1.jpg", colors: ["#ff5f6d", "#5b2cff"] },
  { label: "Beverage splash", prompt: "Sparkling can splashing in clear water, cyan backlight, slow motion", image: "/assets/hf/work-2.jpg", colors: ["#00d2ff", "#0b1f3a"] },
  { label: "Luxury property", prompt: "Modern villa at golden hour, infinity pool, wide drone push-in", image: "/assets/hf/work-4.jpg", colors: ["#ffb347", "#7a1f5c"] },
] as const;
