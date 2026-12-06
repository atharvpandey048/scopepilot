export type Decision = {
  id: string;
  topic: string;
  question: string;
  impact: "high" | "medium" | "low";
  options: string[];
};

export type Analysis = {
  extracted: string[];
  missing: Decision[];
};

export type Answer = {
  decisionId: string;
  topic: string;
  value: string;
};

export type ScopeFeature = {
  name: string;
  description: string;
  priority: string;
};

export type ScopeDocument = {
  summary: string;
  goals: string[];
  features: ScopeFeature[];
  outOfScope: string[];
  assumptions: string[];
  risks: string[];
  deliverables: string[];
  suggestedPhases: (string | { name: string; description?: string })[];
};
