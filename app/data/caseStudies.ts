export interface CaseStudy {
  id: string;
  client: string;
  sector: string;
  tags: string[];
  challenge: string;
  insight: string;
  solution: string;
  metrics: { label: string; value: string }[];
  methodology: string[];
  href: string;
  featured?: boolean;
}

export const caseStudies: CaseStudy[] = [
  {
    id: "trex",
    client: "Trex",
    sector: "Retail / Home Improvement",
    tags: ["#Retail", "#Growth", "#React", "#Unity", "#MobileWeb", "#DIY"],
    challenge:
      "Existing deck design tools were terrible for DIYers. White-label solutions failed to convert browsers into buyers.",
    insight:
      'DIYers needed a real-time updating "shopping list" as they designed — turning inspiration into actionable purchase decisions.',
    solution:
      "React/Unity deck designer with photorealistic rendering that generates material lists in real-time.",
    metrics: [
      { label: "Revenue Growth", value: "2x" },
      { label: "Tech Stack", value: "React + Unity" },
      { label: "Sustained Growth", value: "2 Years" },
    ],
    methodology: ["User Research", "Prototyping", "MVP"],
    href: "/work/trex",
    featured: true,
  },
  {
    id: "capital-one",
    client: "Capital One",
    sector: "Fintech",
    tags: ["#Fintech", "#Efficiency", "#DataViz", "#iPad", "#ExecutiveBuyer"],
    challenge:
      "Sales reps relied on spreadsheets for complex pricing. Sales cycles stretched to 3-5 client visits.",
    insight:
      "Visualizing complex pricing data on iPad transformed client meetings from data dumps into consultative conversations.",
    solution: "iPad data visualization pricing tool for field sales teams.",
    metrics: [
      { label: "Sales Cycle", value: "60% Faster" },
      { label: "Client Visits", value: "1-2 vs 3-5" },
      { label: "Platform", value: "iPad Native" },
    ],
    methodology: ["Iterative UX", "Data Visualization"],
    href: "#",
    featured: true,
  },
  {
    id: "trustid",
    client: "TrustID",
    sector: "Security",
    tags: ["#Security", "#Validation", "#Research", "#InvestmentProtection"],
    challenge:
      "Client wanted to build a phone reputation scoring product based on assumptions about market demand.",
    insight:
      "User research revealed NO market fit — the biggest value was finding the 'No' before millions were spent.",
    solution:
      'Killed the project early through rigorous validation. "Investment Protection" saved the client\'s budget.',
    metrics: [
      { label: "Outcome", value: "Project Killed" },
      { label: "Value", value: "Investment Saved" },
      { label: "Method", value: "Market Validation" },
    ],
    methodology: ["Validation", "Market Fit Analysis"],
    href: "#",
  },
  {
    id: "carfax",
    client: "CARFAX",
    sector: "Automotive",
    tags: ["#Automotive", "#B2B", "#Growth", "#ContextualInquiry"],
    challenge:
      "CARFAX needed to break into the B2B dealership market — a fundamentally different user with different needs.",
    insight:
      "Contextual Inquiry at live auctions revealed dealers needed instant VIN data at the moment of decision.",
    solution: "B2B platform purpose-built for dealer workflows at auction.",
    metrics: [
      { label: "B2B vs B2C", value: "B2B Eclipses B2C" },
      { label: "Method", value: "Contextual Inquiry" },
      { label: "Market", value: "Dealerships" },
    ],
    methodology: ["Contextual Inquiry", "Experience Architecture"],
    href: "#",
    featured: true,
  },
  {
    id: "pbs",
    client: "PBS",
    sector: "Media",
    tags: ["#Media", "#Scale", "#Streaming", "#Platform"],
    challenge:
      "PBS needed to transform from a legacy broadcast network into a digital-first streaming leader.",
    insight:
      'Built "Station Bento" CMS to unify hundreds of independent member stations into one cohesive digital platform.',
    solution: "Scalable streaming architecture serving the entire PBS network.",
    metrics: [
      { label: "Monthly Streams", value: "264M" },
      { label: "Architecture", value: "Station Bento" },
      { label: "Transformation", value: "Broadcast → Digital" },
    ],
    methodology: ["Platform Architecture", "Scale"],
    href: "#",
  },
  {
    id: "forrester",
    client: "Forrester",
    sector: "Research / Media",
    tags: ["#Research", "#Revenue", "#Search", "#UX"],
    challenge:
      "User attrition and stagnant revenue on legacy research products. Users couldn't find what they needed.",
    insight:
      "Search functionality was the bottleneck — users were drowning in content but starving for answers.",
    solution: "Boolean/faceted search implementation that surfaced relevant insights instantly.",
    metrics: [
      { label: "Revenue Growth", value: "20%" },
      { label: "Fix", value: "Search UX" },
      { label: "Impact", value: "Existing Products" },
    ],
    methodology: ["UX Research", "Search Architecture"],
    href: "#",
  },
];

export const statsTicker = [
  { value: "264M", label: "Streams Delivered", client: "PBS" },
  { value: "2x", label: "Revenue Growth", client: "Trex" },
  { value: "60%", label: "Sales Cycles Cut", client: "Capital One" },
  { value: "B2B > B2C", label: "Revenue Shift", client: "CARFAX" },
  { value: "20%", label: "Product Revenue Growth", client: "Forrester" },
];
