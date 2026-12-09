export type Service = {
  slug: string;
  num: string;
  title: string;
  short: string;
  headline: string;
  description: string;
  capabilities: string[];
  motif: "radar" | "mark" | "build" | "neural" | "device" | "frames";
};

export const services: Service[] = [
  {
    slug: "digital-marketing", num: "01", title: "Digital Marketing", short: "Marketing", motif: "radar",
    headline: "Be seen. Be chosen. Be remembered.",
    description: "We help your business reach the right audience, attract qualified leads and turn digital attention into real opportunities.",
    capabilities: ["Search Engine Optimisation", "Paid Advertising", "Social Media Marketing", "Content Marketing", "Lead Generation", "Marketing Automation", "Analytics and Optimisation"],
  },
  {
    slug: "branding", num: "02", title: "Branding & Creative Design", short: "Branding", motif: "mark",
    headline: "Make your brand impossible to ignore.",
    description: "We create memorable brand identities that communicate your value, connect with your audience and distinguish your business from competitors.",
    capabilities: ["Brand Strategy", "Brand Identity", "Logo Design", "Visual Systems", "Marketing Collateral", "Creative Campaigns", "Packaging Design"],
  },
  {
    slug: "web-development", num: "03", title: "Website Development", short: "Web Development", motif: "build",
    headline: "Don't just have a website. Make it work for you.",
    description: "We design and develop high-performing websites that communicate your value, create memorable experiences and convert visitors into customers.",
    capabilities: ["Business Websites", "Corporate Websites", "E-commerce Websites", "Landing Pages", "WordPress Development", "Custom Web Applications", "Website Optimisation"],
  },
  {
    slug: "ai-solutions", num: "04", title: "AI-Powered Solutions", short: "AI Solutions", motif: "neural",
    headline: "Think beyond traditional technology.",
    description: "We bring AI into your business to simplify processes, improve experiences and unlock new opportunities.",
    capabilities: ["AI-Powered Websites", "AI Chatbots", "Business Automation", "AI Integrations", "Intelligent Workflows", "Custom AI Applications"],
  },
  {
    slug: "app-development", num: "05", title: "App Development", short: "App Development", motif: "device",
    headline: "Turn your next big idea into an experience.",
    description: "From business applications to customer-facing mobile experiences, we build digital products designed around real business needs.",
    capabilities: ["Web Applications", "Mobile Applications", "SaaS Platforms", "Custom Software", "API Integrations", "Product Development"],
  },
  {
    slug: "creative-production", num: "06", title: "AI Creative Production", short: "Creative Production", motif: "frames",
    headline: "Create bigger. Produce smarter.",
    description: "We use AI-powered creative workflows and professional art direction to produce compelling visual content for modern brands.",
    capabilities: ["AI Video Advertisements", "Product Photography", "Commercial Creatives", "Social Media Videos", "Campaign Visuals", "Motion Content"],
  },
];

export const method = [
  { word: "FRAME", text: "Define the brand, understand the business and build the right strategy." },
  { word: "FIND", text: "Identify opportunities, attract the right audience and generate demand." },
  { word: "FLOURISH", text: "Use creativity, technology and optimisation to support sustainable growth." },
];

export const whyF3 = [
  { title: "Strategy-led execution", text: "We understand your business and goals first, then choose the work that will move them." },
  { title: "Creativity with purpose", text: "Every design, campaign and piece of content is made to do a business job." },
  { title: "Technology that solves real problems", text: "Websites, apps, automation and AI, built to make things easier for you and your customers." },
  { title: "Long-term growth partnership", text: "We stay with you after launch to measure, learn and keep improving." },
];

export const clients = ["AUN Fragrances", "Amzur", "Stackyon", "Freight Quote Center", "Shopify Promo Hub", "Dorze Data", "Croyant Tech", "NCS London", "Tech is our Passion", "Chaitanya Saradhi", "Awareness USA"];

export const differentiators = [
  { title: "Strategy Before Execution", text: "We understand your business before recommending solutions." },
  { title: "Creativity With Purpose", text: "Every design, campaign and experience has a business objective." },
  { title: "Technology That Moves Forward", text: "We use modern development tools and AI to create smarter digital experiences." },
  { title: "Growth That Can Be Measured", text: "We focus on meaningful business outcomes, not vanity metrics." },
];

export const processSteps = [
  { n: "01", title: "Discover", text: "We understand your business, audience, challenges and objectives." },
  { n: "02", title: "Strategise", text: "We identify opportunities and build a clear roadmap." },
  { n: "03", title: "Create", text: "We bring ideas to life through branding, design and technology." },
  { n: "04", title: "Launch", text: "We execute, deploy and bring your solution to the audience." },
  { n: "05", title: "Optimise", text: "We measure, learn and continuously improve performance." },
];

export const engagementModels = [
  {
    slug: "project", name: "Project-Based", suits: "Businesses with a defined requirement, specific deliverables and a clear timeline, such as a new website, brand identity or app.",
    summary: "For businesses with a defined requirement, specific deliverables and clear timelines.",
    rows: {
      "Best for": "A defined requirement, such as a new website, brand identity or app",
      Scope: "Fixed deliverables agreed up front",
      Duration: "Set timeline, from kick-off to launch",
      Team: "A project team assembled for the job",
      Rhythm: "Milestone reviews and sign-offs",
    },
  },
  {
    slug: "monthly", name: "Monthly Partnership", suits: "Brands that need consistent marketing, content and creative support every month.",
    summary: "For brands looking for consistent marketing, creative and digital support.",
    rows: {
      "Best for": "Ongoing marketing, content and digital upkeep",
      Scope: "A monthly plan, adjusted as priorities change",
      Duration: "Rolling month to month",
      Team: "A consistent core team who knows your brand",
      Rhythm: "Monthly planning and reporting",
    },
  },
  {
    slug: "dedicated", name: "Dedicated Growth Partner", suits: "Businesses that want an extended team working alongside them on strategy, creative, technology and marketing.",
    summary: "For businesses that need an extended team working alongside them on an ongoing basis.",
    rows: {
      "Best for": "Companies that need an extended in-house-style team",
      Scope: "Strategy, creative, technology and marketing together",
      Duration: "Long-term partnership",
      Team: "Dedicated specialists embedded with your team",
      Rhythm: "Weekly collaboration and shared roadmaps",
    },
  },
];

export const industries = [
  { name: "Technology & SaaS", line: "Product sites, launch campaigns and growth marketing for software companies." },
  { name: "Healthcare", line: "Clear, trustworthy digital experiences for clinics, practitioners and health products." },
  { name: "E-commerce & Retail", line: "Storefronts, product visuals and campaigns that turn browsers into buyers." },
  { name: "Manufacturing", line: "Modern brands and lead generation for industrial and B2B businesses." },
  { name: "Professional Services", line: "Credible websites and thought-leadership marketing for consultancies and firms." },
  { name: "Real Estate", line: "Property marketing, listings experiences and visual storytelling." },
  { name: "Food & Hospitality", line: "Brands, menus, social content and booking experiences that make people hungry." },
  { name: "Startups", line: "From first brand to first customers: identity, MVPs and launch marketing." },
];

export const faqs = [
  { q: "What services does F3 Minds offer?", a: "Digital marketing, branding and creative design, website development, AI-powered solutions, app development and AI creative production. You can use one service or bring them together as a complete growth partnership." },
  { q: "Do you work with startups and established businesses?", a: "Yes. We work with founders building their first brand, small and medium-sized businesses, and established companies going through digital transformation." },
  { q: "Can we hire F3 Minds for just one service?", a: "Absolutely. Many clients start with a single project, such as a website or a brand identity, and expand from there if it makes sense." },
  { q: "Do you provide monthly marketing services?", a: "Yes. Our Monthly Partnership model covers consistent marketing, creative and digital support, planned and reviewed every month." },
  { q: "Can you develop AI-powered websites and applications?", a: "Yes. We build AI chatbots, automations, AI integrations and custom AI applications, and we use AI in our own creative production." },
  { q: "Do you work with international clients?", a: "Yes. We work with clients in India and internationally, collaborating remotely across time zones." },
  { q: "How does your project engagement process work?", a: "Every engagement follows five stages: Discover, Strategise, Create, Launch and Optimise. You'll know what's happening at each stage and what's coming next." },
  { q: "How can we get started?", a: "Tell us about your business and goals through the contact page or email contact@f3minds.com. We'll set up a conversation to understand what you need and recommend the right next step." },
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
  industry?: string;
  delivered?: string[];
};

const be = (id: string) => `https://mir-s3-cdn-cf.behance.net/projects/404/${id}.jpg`;
const web = (slug: string) => `/assets/work/${slug}.jpg`;

export const projects: Project[] = [
  // ---------- Websites ----------
  { slug: "shopify-promo-hub", title: "Shopify Promo Hub", kind: "Website", category: "AI", tags: ["AI", "Shopify"], summary: "An AI-curated deal engine that surfaces the best offers across Shopify stores.", url: "https://shopifypromohub.com/", image: web("shopify-promo-hub"), colors: ["#FF5A1F", "#1a0c05"], industry: "E-commerce", delivered: ["Website Development", "AI Solutions"] },
  { slug: "stackyon", title: "Stackyon", kind: "Website", category: "AI", tags: ["AI", "SaaS"], summary: "An AI-native product site, with copy, flow and visuals shipped in a week.", url: "https://stackyon.com/", image: web("stackyon"), colors: ["#FFC928", "#1f1604"], industry: "Technology & SaaS", delivered: ["Website Development", "AI Solutions"] },
  { slug: "freight-quote-center", title: "Freight Quote Center", kind: "Website", category: "WordPress", tags: ["WordPress", "Logistics"], summary: "A custom logistics quoting site: fast, indexable and built for conversion.", url: "https://www.freightquotecenter.com/", image: web("freight-quote-center"), colors: ["#F5F2EB", "#151515"], industry: "Logistics", delivered: ["Website Development"] },
  { slug: "aun-fragrances", title: "AUN Fragrances", kind: "Website", category: "WooCommerce", tags: ["WooCommerce", "Luxury retail"], summary: "A luxury fragrance storefront on WooCommerce, polished and tuned for conversion.", url: "https://aunfragrances.com/", image: web("aun-fragrances"), colors: ["#FF8A3D", "#200d04"], industry: "Luxury retail", delivered: ["E-commerce Website", "Design"] },
  { slug: "amzur", title: "Amzur", kind: "Website", category: "WordPress", tags: ["WordPress", "Enterprise"], summary: "An enterprise services site rebuilt for speed and clarity.", url: "https://amzur.com/", image: web("amzur"), colors: ["#E8B04B", "#1a1204"], industry: "Enterprise technology", delivered: ["Website Development"] },
  { slug: "dorze-data", title: "Dorze Data", kind: "Website", category: "WordPress", tags: ["WordPress", "Consulting"], summary: "A data consultancy site with a corporate feel and a custom theme.", url: "https://dorzedata.com/", image: web("dorze-data"), colors: ["#C9B79C", "#1a1611"], industry: "Data consulting", delivered: ["Website Development"] },
  { slug: "croyant-tech", title: "Croyant Tech", kind: "Website", category: "WordPress", tags: ["WordPress", "IT services"], summary: "An IT services marketing site built from modular blocks.", url: "https://croyanttech.com/", image: web("croyant-tech"), colors: ["#FF5A1F", "#1a0c05"], industry: "IT services", delivered: ["Website Development"] },
  { slug: "tech-is-our-passion", title: "Tech is our Passion", kind: "Website", category: "WordPress", tags: ["WordPress", "Community"], summary: "A tech community site celebrating visionaries and innovators.", url: "https://techisourpassion.com/", image: web("tech-is-our-passion"), colors: ["#FFC928", "#1f1604"], industry: "Tech community", delivered: ["Website Development"] },
  { slug: "ncs-london", title: "NCS London", kind: "Website", category: "WordPress", tags: ["WordPress", "Consulting"], summary: "A UK consultancy site with a bespoke WordPress build.", image: web("ncs-london"), colors: ["#F5F2EB", "#151515"], industry: "Consulting", delivered: ["Website Development"] },
  { slug: "chaitanya-saradhi", title: "Chaitanya Saradhi", kind: "Website", category: "WordPress", tags: ["WordPress", "Non-profit"], summary: "A non-profit site focused on empowering students in the digital age.", image: web("chaitanya-saradhi"), colors: ["#FF8A3D", "#200d04"], industry: "Non-profit", delivered: ["Website Development"] },
  { slug: "awareness-usa", title: "Awareness USA", kind: "Website", category: "WordPress", tags: ["WordPress", "Non-profit"], summary: "A tutoring non-profit site with a clear mission and strong calls to action.", image: web("awareness-usa"), colors: ["#E8B04B", "#1a1204"], industry: "Non-profit / Education", delivered: ["Website Development"] },

  // ---------- Design (Behance) ----------
  { slug: "zest", title: "Zest: Food in a Flash", kind: "Design", category: "UI/UX", tags: ["UI/UX", "Case study"], summary: "A food delivery app UI/UX case study.", url: "https://www.behance.net/gallery/249574257/Zest-Food-in-a-Flash-UIUX-Case-Study", image: be("cd5556249574257.Y3JvcCwxMTY5LDkxNSwyMyww"), colors: ["#C9B79C", "#1a1611"], industry: "Food delivery", delivered: ["UI/UX Design"] },
  { slug: "snapmoney-agent-app", title: "SnapMoney Agent App", kind: "Design", category: "UI/UX", tags: ["Mobile app", "Fintech"], summary: "Mobile finance application design for SnapMoney agents.", url: "https://www.behance.net/gallery/249762765/SnapMoney-Agent-App-Mobile-Finance-Application-Design", image: be("24d257249762765.Y3JvcCwxMTY5LDkxNSwyMyww"), colors: ["#FF5A1F", "#1a0c05"], industry: "Fintech", delivered: ["App UI/UX Design"] },
  { slug: "aun-extrait-de-parfum", title: "AUN Extrait de Parfum", kind: "Design", category: "Branding", tags: ["Packaging", "Social media"], summary: "Packaging and social media design for a luxury fragrance.", url: "https://www.behance.net/gallery/249664403/AUN-Extrait-de-Parfum-Packaging-Social-Media-Design", image: be("347e8a249664403.Y3JvcCwxMTY5LDkxNSwyMyww"), colors: ["#FFC928", "#1f1604"], industry: "Luxury retail", delivered: ["Packaging", "Social Media Design"] },
  { slug: "healora", title: "Healora", kind: "Design", category: "UI/UX", tags: ["Mobile app", "Healthcare"], summary: "Doctor appointment app UI/UX design.", url: "https://www.behance.net/gallery/249648355/Healora-Doctor-Appointment-App-UIUX-Design", image: be("251fcb249648355.Y3JvcCwzMDU5LDIzOTIsNTgzLDA"), colors: ["#F5F2EB", "#151515"], industry: "Healthcare", delivered: ["App UI/UX Design"] },
  { slug: "orbit", title: "Orbit", kind: "Design", category: "UI/UX", tags: ["Mobile app", "Travel"], summary: "The future of flight booking, as a mobile app.", url: "https://www.behance.net/gallery/248853125/Orbit-The-Future-of-Flight-Booking-Mobile-App", image: be("7a9b14248853125.Y3JvcCwxMTY5LDkxNSwyMCww"), colors: ["#FF8A3D", "#200d04"], industry: "Travel", delivered: ["App UI/UX Design"] },
  { slug: "vedic-stone", title: "Vedic Stone", kind: "Design", category: "Web design", tags: ["Landing page", "Luxury"], summary: "A luxury architectural surfaces landing page.", url: "https://www.behance.net/gallery/248849751/Vedic-Stone-Luxury-Architectural-Surface-Landing-Page", image: be("f91dd1248849751.Y3JvcCwzODM1LDMwMDAsMzMyLDA"), colors: ["#E8B04B", "#1a1204"], industry: "Architecture & materials", delivered: ["Landing Page Design"] },
  { slug: "snapmoney-landing", title: "SnapMoney Landing Page", kind: "Design", category: "Web design", tags: ["Landing page", "Fintech"], summary: "A fintech landing page experience.", url: "https://www.behance.net/gallery/248849029/SnapMoney-FinTech-Landing-Page-Experience", image: be("891c35248849029.Y3JvcCwzODM1LDMwMDAsMzMyLDA"), colors: ["#C9B79C", "#1a1611"], industry: "Fintech", delivered: ["Landing Page Design"] },
  { slug: "authentication-ui", title: "Authentication UI Concepts", kind: "Design", category: "UI/UX", tags: ["UI concepts"], summary: "A set of sign-in and sign-up interface concepts.", url: "https://www.behance.net/gallery/248847931/Authentication-UI-Design-Concepts", image: be("b3d4ac248847931.Y3JvcCwzODM1LDMwMDAsMzMyLDA"), colors: ["#FF5A1F", "#1a0c05"], industry: "Product design", delivered: ["UI Design"] },
  { slug: "digital-marketing-mockup", title: "Digital Marketing Mockup", kind: "Design", category: "Social media", tags: ["Mockup", "Marketing"], summary: "Mobile mockups for a digital marketing campaign.", url: "https://www.behance.net/gallery/187474943/Digitla-Marketing-Mobile-Mockup", image: be("ae225f187474943.Y3JvcCwyNDczLDE5MzQsMCw3ODk"), colors: ["#FFC928", "#1f1604"], industry: "Marketing", delivered: ["Social Media Design"] },
  { slug: "o9-infra-logo", title: "o9 Infra Logo", kind: "Design", category: "Branding", tags: ["Logo"], summary: "Logo design for o9 Infra.", url: "https://www.behance.net/gallery/122325061/o9-Infra-Logo", image: be("577ca8122325061.Y3JvcCwxMzgwLDEwODAsMjcwLDA"), colors: ["#F5F2EB", "#151515"], industry: "Infrastructure", delivered: ["Logo Design"] },
  { slug: "maruthi-logo", title: "Maruthi Logo", kind: "Design", category: "Branding", tags: ["Logo"], summary: "Logo design for Maruthi.", url: "https://www.behance.net/gallery/122324427/Maruthi-logo", image: be("cd01fd122324427.Y3JvcCwyMjM0LDE3NDgsMTIxLDA"), colors: ["#FF8A3D", "#200d04"], industry: "Brand identity", delivered: ["Logo Design"] },
  { slug: "grocery-store-card", title: "Grocery Store Card", kind: "Design", category: "Print", tags: ["Card design"], summary: "Card design for a grocery store.", url: "https://www.behance.net/gallery/122319941/Grocery-Store-Card-Design", image: be("5948ae122319941.Y3JvcCw0MjcwLDMzNDAsMjUzLDA"), colors: ["#E8B04B", "#1a1204"], industry: "Retail", delivered: ["Print Design"] },
];

export const featuredProjects = ["aun-fragrances", "stackyon", "amzur", "snapmoney-agent-app", "freight-quote-center"]
  .map((s) => projects.find((p) => p.slug === s)!);

export const BEHANCE_URL = "https://www.behance.net/ferozshaik665e";
export const CONTACT_EMAIL = "contact@f3minds.com";

export const studioPrompts = [
  { label: "Product film", prompt: "Sleek sneaker floating mid-air, violet rim light, slow orbit camera", image: "/assets/hf/studio.jpg", colors: ["#C9B79C", "#1a1611"] },
  { label: "Fashion editorial", prompt: "Model in bold spring streetwear, coral and purple grade, magazine cover", image: "/assets/hf/work-1.jpg", colors: ["#FF5A1F", "#1a0c05"] },
  { label: "Beverage splash", prompt: "Sparkling can splashing in clear water, cyan backlight, slow motion", image: "/assets/hf/work-2.jpg", colors: ["#FFC928", "#1f1604"] },
  { label: "Luxury property", prompt: "Modern villa at golden hour, infinity pool, wide drone push-in", image: "/assets/hf/work-4.jpg", colors: ["#F5F2EB", "#151515"] },
] as const;
