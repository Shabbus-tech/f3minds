/** Growth Opportunity Finder: six questions, scored across five growth areas. */

export type Area = "visibility" | "leads" | "conversion" | "brand" | "technology";

export type Option = { label: string; gaps: Partial<Record<Area, number>> };
export type Question = { id: string; q: string; help: string; options: Option[] };

export const questions: Question[] = [
  {
    id: "stage",
    q: "Which best describes your business?",
    help: "This helps us tailor the recommendations to where you are today.",
    options: [
      { label: "Startup or new business", gaps: { brand: 2, visibility: 1 } },
      { label: "Small or medium-sized business", gaps: { leads: 1, visibility: 1 } },
      { label: "Established company", gaps: { technology: 1, conversion: 1 } },
      { label: "E-commerce brand", gaps: { conversion: 2, leads: 1 } },
      { label: "Local business", gaps: { visibility: 2, leads: 1 } },
    ],
  },
  {
    id: "goal",
    q: "What is your main goal for the next six months?",
    help: "Pick the one that matters most right now.",
    options: [
      { label: "Get noticed by more of the right people", gaps: { visibility: 3 } },
      { label: "Generate more qualified leads", gaps: { leads: 3 } },
      { label: "Turn more visitors into customers", gaps: { conversion: 3 } },
      { label: "Build a stronger, more credible brand", gaps: { brand: 3 } },
      { label: "Launch a new product, app or platform", gaps: { technology: 3, brand: 1 } },
    ],
  },
  {
    id: "website",
    q: "How would you describe your website today?",
    help: "Be honest: this is where many businesses lose customers.",
    options: [
      { label: "We don't have one yet", gaps: { conversion: 3, brand: 2, visibility: 2 } },
      { label: "It looks outdated", gaps: { conversion: 2, brand: 2 } },
      { label: "It looks fine but doesn't bring enquiries", gaps: { conversion: 3, leads: 1 } },
      { label: "It works well for us", gaps: {} },
    ],
  },
  {
    id: "channels",
    q: "How do most new customers find you today?",
    help: "Your current channels show where the next opportunity is.",
    options: [
      { label: "Mostly word of mouth and referrals", gaps: { visibility: 3, leads: 2 } },
      { label: "Social media", gaps: { leads: 1, conversion: 1 } },
      { label: "Google and search", gaps: { brand: 1 } },
      { label: "Paid advertising", gaps: { conversion: 1, brand: 1 } },
      { label: "We're not sure", gaps: { leads: 2, visibility: 2 } },
    ],
  },
  {
    id: "marketing",
    q: "How consistent is your marketing?",
    help: "Consistency is usually the difference between spikes and steady growth.",
    options: [
      { label: "We don't do regular marketing", gaps: { visibility: 3, leads: 3 } },
      { label: "Occasional campaigns and posts", gaps: { leads: 2, visibility: 1 } },
      { label: "Regular, but we don't measure results", gaps: { conversion: 2, leads: 1 } },
      { label: "Regular and measured", gaps: {} },
    ],
  },
  {
    id: "tech",
    q: "Where could technology or AI help your business most?",
    help: "Choose the area that would save the most time or create the most value.",
    options: [
      { label: "Automating repetitive work", gaps: { technology: 3 } },
      { label: "Answering customer questions faster", gaps: { technology: 2, conversion: 1 } },
      { label: "Producing content and visuals", gaps: { technology: 1, brand: 2 } },
      { label: "A custom app or platform", gaps: { technology: 3 } },
      { label: "Not sure yet", gaps: { technology: 1 } },
    ],
  },
];

export const areas: Record<Area, { title: string; why: string; actions: string[]; service: { slug: string; name: string } }> = {
  visibility: {
    title: "Visibility",
    why: "The right people aren't finding you often enough. Growth starts with being seen where your customers are already looking.",
    actions: ["Fix the search basics on your website so Google understands what you offer", "Choose one or two social channels and post consistently", "Test a small, targeted paid campaign to learn which audiences respond"],
    service: { slug: "digital-marketing", name: "Digital Marketing" },
  },
  leads: {
    title: "Lead generation",
    why: "Attention isn't turning into enquiries. A clear offer and a simple path to contact you can change that quickly.",
    actions: ["Create one clear offer, such as a consultation or quote, and promote it everywhere", "Add a lead capture form or WhatsApp entry point to key pages", "Follow up every enquiry with a simple automated email sequence"],
    service: { slug: "digital-marketing", name: "Digital Marketing" },
  },
  conversion: {
    title: "Website conversion",
    why: "Visitors arrive but don't act. Your website should explain your value in seconds and make the next step obvious.",
    actions: ["Rewrite your homepage headline around the customer's problem", "Put one primary call to action on every page", "Make the site fast and easy to use on mobile"],
    service: { slug: "web-development", name: "Website Development" },
  },
  brand: {
    title: "Brand clarity",
    why: "Customers can't quickly tell what makes you different. A clear, consistent brand builds trust before the first conversation.",
    actions: ["Define your positioning in one sentence", "Create a consistent visual identity across website, social and print", "Show proof: real work, real clients, real outcomes"],
    service: { slug: "branding", name: "Branding & Creative Design" },
  },
  technology: {
    title: "Technology and AI",
    why: "Manual work and missing tools are slowing you down. The right automation or product can save time and open new revenue.",
    actions: ["List the three most repetitive tasks in your business and automate one", "Add an AI assistant to answer common customer questions", "Scope the smallest version of the app or platform you need"],
    service: { slug: "ai-solutions", name: "AI-Powered Solutions" },
  },
};

export function score(answers: number[]) {
  const totals: Record<Area, number> = { visibility: 0, leads: 0, conversion: 0, brand: 0, technology: 0 };
  answers.forEach((a, i) => {
    const g = questions[i]?.options[a]?.gaps ?? {};
    (Object.keys(g) as Area[]).forEach((k) => (totals[k] += g[k] ?? 0));
  });
  const max = Math.max(1, ...Object.values(totals));
  const ranked = (Object.keys(totals) as Area[])
    .map((k) => ({ area: k, value: totals[k], pct: Math.round((totals[k] / max) * 100) }))
    .sort((a, b) => b.value - a.value);
  return ranked;
}
