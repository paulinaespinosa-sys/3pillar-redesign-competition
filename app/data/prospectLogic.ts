export const industries = [
  { id: "fintech", label: "Fintech", icon: "💳" },
  { id: "retail", label: "Retail & E-Commerce", icon: "🛒" },
  { id: "media", label: "Media & Entertainment", icon: "📺" },
  { id: "healthcare", label: "Healthcare", icon: "🏥" },
  { id: "automotive", label: "Automotive", icon: "🚗" },
  { id: "security", label: "Security & Identity", icon: "🔒" },
] as const;

export const roles = [
  { id: "cto", label: "CTO / VP Engineering", icon: "⚙️" },
  { id: "vp-product", label: "VP Product", icon: "📋" },
  { id: "cmo", label: "CMO / Marketing Lead", icon: "📣" },
  { id: "ceo", label: "CEO / Founder", icon: "🎯" },
] as const;

export const goals = [
  { id: "revenue", label: "Revenue Growth", icon: "📈" },
  { id: "efficiency", label: "Cost Reduction", icon: "⚡" },
  { id: "retention", label: "User Retention", icon: "🔄" },
  { id: "transformation", label: "Digital Transformation", icon: "🚀" },
] as const;

export type IndustryId = (typeof industries)[number]["id"];
export type RoleId = (typeof roles)[number]["id"];
export type GoalId = (typeof goals)[number]["id"];

interface ProspectResult {
  caseStudyIds: string[];
  capabilities: string[];
  headline: string;
  pitch: string;
}

const decisionTree: Record<string, ProspectResult> = {
  "fintech-efficiency": {
    caseStudyIds: ["capital-one", "forrester"],
    capabilities: ["Data Visualization", "iPad/Mobile Development", "UX Research"],
    headline: "Streamline Operations, Accelerate Sales",
    pitch:
      "We've helped financial institutions cut sales cycles by 60% through intuitive data visualization. Our design-first approach transforms complex data into actionable tools your teams will actually use.",
  },
  "fintech-revenue": {
    caseStudyIds: ["capital-one", "forrester"],
    capabilities: ["Data Visualization", "Product Strategy", "Revenue Optimization"],
    headline: "Turn Data Into Revenue",
    pitch:
      "From Capital One's 60% faster sales cycles to Forrester's 20% revenue growth — we build products that directly impact your bottom line through design-led innovation.",
  },
  "fintech-retention": {
    caseStudyIds: ["forrester", "capital-one"],
    capabilities: ["Search UX", "User Research", "Retention Analytics"],
    headline: "Keep Users Engaged, Reduce Attrition",
    pitch:
      "When Forrester's users couldn't find what they needed, revenue stagnated. We rebuilt their search experience and drove 20% growth. The same methodology applies to any platform losing users to friction.",
  },
  "fintech-transformation": {
    caseStudyIds: ["capital-one", "pbs"],
    capabilities: ["Platform Architecture", "Digital Strategy", "Change Management"],
    headline: "Modernize Your Financial Platform",
    pitch:
      "We've guided organizations from legacy systems to modern digital platforms — transforming both the technology and the user experience that drives adoption.",
  },
  "retail-revenue": {
    caseStudyIds: ["trex", "carfax"],
    capabilities: ["Mobile/Web Development", "React/Unity", "E-Commerce UX"],
    headline: "Design Products That Double Revenue",
    pitch:
      "Trex doubled revenue two years running with our deck designer. We don't just build features — we design purchase experiences that convert browsers into buyers.",
  },
  "retail-efficiency": {
    caseStudyIds: ["trex", "capital-one"],
    capabilities: ["Process Automation", "Tool Design", "Workflow Optimization"],
    headline: "Eliminate Friction, Increase Throughput",
    pitch:
      "From replacing failed white-label solutions to streamlining sales processes, we find the friction in your operations and design it away.",
  },
  "retail-retention": {
    caseStudyIds: ["trex", "forrester"],
    capabilities: ["User Research", "Engagement Design", "Product Analytics"],
    headline: "Build Experiences Users Return To",
    pitch:
      "Trex's deck designer didn't just sell products — it became a destination. We design sticky experiences that turn one-time visitors into repeat customers.",
  },
  "retail-transformation": {
    caseStudyIds: ["trex", "carfax"],
    capabilities: ["Digital Product Design", "Platform Strategy", "Market Expansion"],
    headline: "Transform Your Retail Experience",
    pitch:
      "Whether it's Trex revolutionizing deck design or CARFAX breaking into B2B, we help retail brands create entirely new digital channels.",
  },
  "media-revenue": {
    caseStudyIds: ["pbs", "forrester"],
    capabilities: ["Streaming Architecture", "Content Platform", "Monetization"],
    headline: "Scale Content, Scale Revenue",
    pitch:
      "264M monthly streams for PBS. 20% revenue growth for Forrester. We build media platforms that scale content delivery and revenue simultaneously.",
  },
  "media-efficiency": {
    caseStudyIds: ["pbs", "forrester"],
    capabilities: ["Platform Unification", "CMS Architecture", "Search"],
    headline: "Unify Your Content Operations",
    pitch:
      "PBS had hundreds of independent stations. We built Station Bento to unify them all. The same platform thinking can streamline any content operation.",
  },
  "media-retention": {
    caseStudyIds: ["forrester", "pbs"],
    capabilities: ["Search UX", "Content Discovery", "Engagement"],
    headline: "Help Users Find What They Need",
    pitch:
      "When users can't find content, they leave. We transformed Forrester's search experience and drove 20% growth. Content discovery is our specialty.",
  },
  "media-transformation": {
    caseStudyIds: ["pbs", "forrester"],
    capabilities: ["Streaming Architecture", "Digital Strategy", "Platform Migration"],
    headline: "From Legacy to Digital Leader",
    pitch:
      "PBS went from broadcast to 264M digital streams. We guide media organizations through complete digital transformation — technology, content strategy, and user experience.",
  },
  "automotive-revenue": {
    caseStudyIds: ["carfax", "trex"],
    capabilities: ["B2B Platform", "Market Expansion", "Field Research"],
    headline: "Open New Revenue Channels",
    pitch:
      "CARFAX's B2B revenue now eclipses B2C — all because we did contextual inquiry at live auctions and built what dealers actually needed. Real research drives real revenue.",
  },
  "security-efficiency": {
    caseStudyIds: ["trustid", "capital-one"],
    capabilities: ["Market Validation", "Investment Protection", "Research"],
    headline: "Validate Before You Build",
    pitch:
      "We saved TrustID from building a product nobody wanted. Sometimes the most valuable outcome is a confident 'No' — before millions are spent on the wrong solution.",
  },
};

export function getProspectResult(
  industry: string,
  goal: string
): ProspectResult {
  const key = `${industry}-${goal}`;
  return (
    decisionTree[key] ?? {
      caseStudyIds: ["trex", "capital-one", "pbs"],
      capabilities: ["Product Strategy", "Design-First Methodology", "Engineering Excellence"],
      headline: "Outcomes Over Services",
      pitch:
        "We don't just build software — we build products that drive measurable business outcomes. Our design-first methodology has delivered 2x revenue growth, 60% faster sales cycles, and 264M monthly streams.",
    }
  );
}
