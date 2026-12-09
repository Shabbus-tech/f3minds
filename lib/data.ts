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
  client: string;
  title: string;
  category: string;
  year: string;
  colors: [string, string];
  image: string;
  summary: string;
  challenge: string;
  approach: string;
  services: string[];
};

export const projects: Project[] = [
  {
    slug: "spring-drop",
    client: "Fashion label",
    title: "Spring Drop Campaign",
    category: "Fashion",
    year: "2026",
    colors: ["#ff5f6d", "#5b2cff"],
    image: "/assets/generated/work-1.jpg",
    summary: "A full seasonal campaign of editorial imagery and motion, produced without a single physical shoot.",
    challenge: "Launch a new collection across social and paid channels with a tight timeline and budget.",
    approach:
      "We art-directed editorial looks in Higgsfield, animated the strongest frames into short films and cut dozens of ad variations for testing.",
    services: ["AI Video & Ads", "Content Production", "Social Media"],
  },
  {
    slug: "splash-launch",
    client: "Beverage brand",
    title: "Splash Product Launch",
    category: "Beverage",
    year: "2026",
    colors: ["#00d2ff", "#0b1f3a"],
    image: "/assets/generated/work-2.jpg",
    summary: "A cinematic product film and launch kit for a new sparkling drink.",
    challenge: "Create premium, high-speed liquid shots without the cost of phantom-camera production.",
    approach: "Generated hero product stills, turned them into slow-motion camera moves and built a launch landing page around them.",
    services: ["AI Video & Ads", "Web Experiences"],
  },
  {
    slug: "sprint-series",
    client: "Fitness brand",
    title: "Sprint Social Series",
    category: "Fitness",
    year: "2025",
    colors: ["#c6ff3d", "#14532d"],
    image: "/assets/generated/work-3.jpg",
    summary: "A weekly short-form series built to grow an athletic community.",
    challenge: "Stay on a high-volume posting schedule without the content feeling repetitive.",
    approach: "A modular creative system: recurring formats, AI-generated backdrops and a weekly test-and-learn loop.",
    services: ["Social Media", "Performance Marketing"],
  },
  {
    slug: "villa-reels",
    client: "Real estate developer",
    title: "Villa Walkthrough Reels",
    category: "Real estate",
    year: "2025",
    colors: ["#ffb347", "#7a1f5c"],
    image: "/assets/generated/work-4.jpg",
    summary: "Cinematic property reels that sold the lifestyle before construction finished.",
    challenge: "Market properties that didn't exist yet.",
    approach: "Generated photoreal interiors and exteriors from renders, then produced camera-moving walkthrough reels.",
    services: ["Content Production", "AI Video & Ads"],
  },
  {
    slug: "glow-skincare",
    client: "Beauty brand",
    title: "Glow Skincare Visuals",
    category: "Beauty",
    year: "2025",
    colors: ["#a18cd1", "#1f1147"],
    image: "/assets/generated/work-5.jpg",
    summary: "A refreshed visual identity and product imagery library for a skincare line.",
    challenge: "Bring a consistent premium look across ecommerce, social and paid.",
    approach: "Defined a visual system, then generated and retouched a library of product scenes in it.",
    services: ["Brand Strategy", "Content Production"],
  },
];

export const studioPrompts = [
  { label: "Product film", prompt: "Sleek sneaker floating mid-air, violet rim light, slow orbit camera", image: "/assets/generated/studio.jpg", colors: ["#7b5cff", "#c6ff3d"] },
  { label: "Fashion editorial", prompt: "Model in bold spring streetwear, coral and purple grade, magazine cover", image: "/assets/generated/work-1.jpg", colors: ["#ff5f6d", "#5b2cff"] },
  { label: "Beverage splash", prompt: "Sparkling can splashing in clear water, cyan backlight, slow motion", image: "/assets/generated/work-2.jpg", colors: ["#00d2ff", "#0b1f3a"] },
  { label: "Luxury property", prompt: "Modern villa at golden hour, infinity pool, wide drone push-in", image: "/assets/generated/work-4.jpg", colors: ["#ffb347", "#7a1f5c"] },
] as const;
