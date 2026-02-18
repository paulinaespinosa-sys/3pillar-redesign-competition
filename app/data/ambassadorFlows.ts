export interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  suggestions?: string[];
}

export interface ConversationNode {
  messages: ChatMessage[];
  next: Record<string, string>; // suggestion text → next node id
}

export const conversationTree: Record<string, ConversationNode> = {
  greeting: {
    messages: [
      {
        id: "g1",
        role: "assistant",
        text: "Hi, I'm the 3Pillar AI Ambassador. I can help you find relevant case studies and understand how we drive outcomes for companies like yours.",
        suggestions: [
          "I want to grow revenue",
          "I need to reduce costs",
          "Tell me about your work",
          "What makes you different?",
        ],
      },
    ],
    next: {
      "I want to grow revenue": "revenue",
      "I need to reduce costs": "efficiency",
      "Tell me about your work": "work-overview",
      "What makes you different?": "differentiator",
    },
  },
  revenue: {
    messages: [
      {
        id: "r1",
        role: "assistant",
        text: "Revenue growth is our sweet spot. To recommend the most relevant examples, what industry are you in?",
        suggestions: [
          "Fintech / Financial Services",
          "Retail / E-Commerce",
          "Media / Entertainment",
          "Something else",
        ],
      },
    ],
    next: {
      "Fintech / Financial Services": "revenue-fintech",
      "Retail / E-Commerce": "revenue-retail",
      "Media / Entertainment": "revenue-media",
      "Something else": "revenue-general",
    },
  },
  "revenue-fintech": {
    messages: [
      {
        id: "rf1",
        role: "assistant",
        text: "Great — in fintech, two cases stand out:\n\n**Capital One**: We built an iPad pricing visualization tool that cut sales cycles by 60% — from 3-5 visits down to 1-2.\n\n**Forrester**: Our search UX redesign drove 20% growth in existing product revenue.\n\nBoth started with design research, not technical specs.",
        suggestions: [
          "Tell me more about Capital One",
          "How does your process work?",
          "Try the Prospect Engine",
          "Start over",
        ],
      },
    ],
    next: {
      "Tell me more about Capital One": "capital-one-deep",
      "How does your process work?": "methodology",
      "Try the Prospect Engine": "prospect-cta",
      "Start over": "greeting",
    },
  },
  "revenue-retail": {
    messages: [
      {
        id: "rr1",
        role: "assistant",
        text: "In retail, our Trex case study is a standout:\n\n**Trex**: We built a React/Unity deck designer that doubled their revenue two years running. The key insight? DIYers needed a real-time 'shopping list' — not just a design tool.\n\n**CARFAX**: Our B2B platform for dealers now generates more revenue than their consumer business.",
        suggestions: [
          "Read the Trex case study",
          "How does your process work?",
          "Try the Prospect Engine",
          "Start over",
        ],
      },
    ],
    next: {
      "Read the Trex case study": "trex-cta",
      "How does your process work?": "methodology",
      "Try the Prospect Engine": "prospect-cta",
      "Start over": "greeting",
    },
  },
  "revenue-media": {
    messages: [
      {
        id: "rm1",
        role: "assistant",
        text: "For media companies, scale and engagement are everything:\n\n**PBS**: We helped them transition from broadcast to digital, now delivering 264M video streams per month through our Station Bento architecture.\n\n**Forrester**: Rebuilt their search to help users find insights faster, driving 20% revenue growth.",
        suggestions: [
          "How did PBS scale so fast?",
          "How does your process work?",
          "Try the Prospect Engine",
          "Start over",
        ],
      },
    ],
    next: {
      "How did PBS scale so fast?": "pbs-deep",
      "How does your process work?": "methodology",
      "Try the Prospect Engine": "prospect-cta",
      "Start over": "greeting",
    },
  },
  "revenue-general": {
    messages: [
      {
        id: "rg1",
        role: "assistant",
        text: "Across industries, our revenue impact speaks for itself:\n\n• **2x revenue** for Trex with a design-first deck builder\n• **60% faster sales cycles** for Capital One\n• **264M streams/month** for PBS\n• **20% revenue growth** for Forrester\n\nThe common thread? We start with user research, not feature lists.",
        suggestions: [
          "Try the Prospect Engine",
          "How does your process work?",
          "What makes you different?",
          "Start over",
        ],
      },
    ],
    next: {
      "Try the Prospect Engine": "prospect-cta",
      "How does your process work?": "methodology",
      "What makes you different?": "differentiator",
      "Start over": "greeting",
    },
  },
  efficiency: {
    messages: [
      {
        id: "e1",
        role: "assistant",
        text: "Cost reduction often comes from better tools and smarter validation:\n\n**Capital One**: Replaced spreadsheet-based pricing with an iPad tool — cut sales visits from 5 to 2.\n\n**TrustID**: We saved them from building a product with no market fit. Sometimes the best investment is finding the 'No' early.\n\nWhat resonates more with your situation?",
        suggestions: [
          "Better tools for my team",
          "Validate before we build",
          "Try the Prospect Engine",
          "Start over",
        ],
      },
    ],
    next: {
      "Better tools for my team": "capital-one-deep",
      "Validate before we build": "trustid-deep",
      "Try the Prospect Engine": "prospect-cta",
      "Start over": "greeting",
    },
  },
  "work-overview": {
    messages: [
      {
        id: "wo1",
        role: "assistant",
        text: "We've worked across fintech, retail, media, automotive, and security. Here are highlights:\n\n📈 **Trex** — 2x revenue with a React/Unity deck designer\n💳 **Capital One** — 60% faster sales cycles\n📺 **PBS** — 264M monthly streams\n🚗 **CARFAX** — B2B revenue eclipses B2C\n🔒 **TrustID** — Saved investment by killing a bad idea early\n📊 **Forrester** — 20% revenue growth via search UX\n\nWant to dive deeper into any of these?",
        suggestions: [
          "Tell me about Trex",
          "Tell me about Capital One",
          "Try the Prospect Engine",
          "Start over",
        ],
      },
    ],
    next: {
      "Tell me about Trex": "trex-cta",
      "Tell me about Capital One": "capital-one-deep",
      "Try the Prospect Engine": "prospect-cta",
      "Start over": "greeting",
    },
  },
  differentiator: {
    messages: [
      {
        id: "d1",
        role: "assistant",
        text: "Three things set us apart:\n\n**1. Product Mindset** — We think like product owners, not vendors. Every decision optimizes for your users' outcomes.\n\n**2. Design First** — We research before we build. That's how we killed TrustID early (saving millions) and doubled Trex's revenue.\n\n**3. Measurable Outcomes** — No vanity metrics. 2x revenue. 60% faster cycles. 264M streams. We prove our impact.",
        suggestions: [
          "Show me the proof",
          "How does your process work?",
          "Try the Prospect Engine",
          "Start over",
        ],
      },
    ],
    next: {
      "Show me the proof": "work-overview",
      "How does your process work?": "methodology",
      "Try the Prospect Engine": "prospect-cta",
      "Start over": "greeting",
    },
  },
  methodology: {
    messages: [
      {
        id: "m1",
        role: "assistant",
        text: "Our methodology follows three principles:\n\n**Minimize Time to Value** — Ship fast, validate faster. We build MVPs that test real hypotheses.\n\n**Solve for Need** — Deep user research before any code. Contextual inquiry, journey mapping, validation testing.\n\n**Excel at Change** — Products evolve. We build architectures that flex with your business.\n\nThe Trex case study shows all three in action — want to see it?",
        suggestions: [
          "Read the Trex case study",
          "Try the Prospect Engine",
          "Start over",
        ],
      },
    ],
    next: {
      "Read the Trex case study": "trex-cta",
      "Try the Prospect Engine": "prospect-cta",
      "Start over": "greeting",
    },
  },
  "capital-one-deep": {
    messages: [
      {
        id: "cod1",
        role: "assistant",
        text: "**Capital One** needed to modernize their commercial sales process. Reps were carrying binders of spreadsheets to client meetings.\n\nWe designed an iPad pricing tool that visualized complex data interactively. Reps could model scenarios in real-time with clients, transforming meetings from data dumps into consultative conversations.\n\n**Result**: Sales cycles dropped from 3-5 visits to 1-2. That's a 60% efficiency gain.",
        suggestions: [
          "Try the Prospect Engine",
          "Tell me about your work",
          "Start over",
        ],
      },
    ],
    next: {
      "Try the Prospect Engine": "prospect-cta",
      "Tell me about your work": "work-overview",
      "Start over": "greeting",
    },
  },
  "trustid-deep": {
    messages: [
      {
        id: "td1",
        role: "assistant",
        text: "**TrustID** came to us wanting to build a phone reputation scoring product. They were confident in the idea.\n\nOur validation research told a different story — there was no market fit. Instead of building something nobody wanted, we helped them make the hardest (and smartest) decision: kill the project.\n\nWe call this **Investment Protection**. The value wasn't a product — it was the millions saved by finding the 'No' early.",
        suggestions: [
          "That's interesting",
          "Try the Prospect Engine",
          "Start over",
        ],
      },
    ],
    next: {
      "That's interesting": "work-overview",
      "Try the Prospect Engine": "prospect-cta",
      "Start over": "greeting",
    },
  },
  "pbs-deep": {
    messages: [
      {
        id: "pd1",
        role: "assistant",
        text: "**PBS** had a massive challenge: hundreds of independent member stations, each with their own digital presence, trying to compete in a streaming world.\n\nWe built **Station Bento** — a unified CMS that let every station publish content while maintaining PBS's brand and streaming infrastructure.\n\n**Result**: 264M video streams per month. That's broadcast-to-digital transformation at national scale.",
        suggestions: [
          "Try the Prospect Engine",
          "Tell me about your work",
          "Start over",
        ],
      },
    ],
    next: {
      "Try the Prospect Engine": "prospect-cta",
      "Tell me about your work": "work-overview",
      "Start over": "greeting",
    },
  },
  "trex-cta": {
    messages: [
      {
        id: "tc1",
        role: "assistant",
        text: "The Trex case study is one of our best examples of design-first methodology driving real business outcomes. You can read the full story with scroll-triggered storytelling.\n\n→ [Read the Trex Case Study](/work/trex)\n\nOr try our Prospect Engine for personalized recommendations based on your industry and goals.",
        suggestions: [
          "Try the Prospect Engine",
          "Start over",
        ],
      },
    ],
    next: {
      "Try the Prospect Engine": "prospect-cta",
      "Start over": "greeting",
    },
  },
  "prospect-cta": {
    messages: [
      {
        id: "pc1",
        role: "assistant",
        text: "The Prospect Engine will match you with relevant case studies and capabilities based on your industry, role, and goals. It takes about 30 seconds.\n\n→ [Launch the Prospect Engine](/prospect)\n\nOr I can keep chatting if you have more questions!",
        suggestions: ["Tell me about your work", "What makes you different?", "Start over"],
      },
    ],
    next: {
      "Tell me about your work": "work-overview",
      "What makes you different?": "differentiator",
      "Start over": "greeting",
    },
  },
};
