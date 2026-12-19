export type Metric = { value: string; label: string };

export type TechnicalDecision = {
  title: string;
  challenge: string;
  decision: string;
  reasoning: string;
  tradeoff: string;
};

export type ProductDecision = {
  title: string;
  context: string;
  decision: string;
  why: string;
  tradeoff: string;
};

export type TechnicalData = {
  overview: string;
  problem: string;
  constraints: string[];
  architecture: {
    intro: string;
    steps: { label: string; note?: string }[];
  };
  decisions: TechnicalDecision[];
  quality: {
    intro: string;
    items: { label: string; sub?: string }[];
  };
  contribution: string[];
  stack: string[];
  lessons: string;
};

export type ProductData = {
  summary: string;
  users: { who: string; needs: string[] };
  problem: string;
  before: string[];
  goals: string[];
  decisions: ProductDecision[];
  outcomes: Metric[];
  outcomeNotes: string[];
  role: string[];
  learned: string;
};

export type CaseStudyMeta = {
  slug: string;
  name: string;
  tagline: string;
  badge: string;
  description: string;
  metrics: Metric[];
  tags: string[];
  github?: string;
};

export type CaseStudy = {
  meta: CaseStudyMeta;
  technical: TechnicalData;
  product: ProductData;
};
