import type { Analysis, Answer, Decision, ScopeDocument } from "@/lib/types";

export const DEMO_IDEA =
  "A neighborhood meal delivery app connecting local restaurants with busy residents who want fresh meals and reliable delivery.";

export const DEMO_QUESTION_DELAY_MS = 650;

export const DEMO_NOTICE =
  "Demo mode: sample answers and a prepared scope are running locally. No AI API requests were made.";

export const AI_FALLBACK_NOTICE =
  "AI generation is temporarily unavailable, so ScopePilot used prepared sample guidance. You can continue and try again later.";

const demoDecisions: Decision[] = [
  {
    id: "demo-audience",
    topic: "Target customers",
    question: "Who should the service focus on first?",
    why: "The first audience shapes the ordering experience, delivery options, and launch priorities.",
    impact: "high",
    options: ["Office workers", "Families", "Students"],
  },
  {
    id: "demo-restaurant-tools",
    topic: "Restaurant operations",
    question: "How should restaurants manage menus and incoming orders?",
    why: "A clear order workflow helps restaurants keep menus current and avoid missed orders.",
    impact: "medium",
    options: ["Restaurant dashboard", "Staff-managed updates", "POS integration"],
  },
  {
    id: "demo-delivery",
    topic: "Delivery model",
    question: "Who will deliver the meals?",
    why: "The delivery model affects cost, coverage, and the reliability customers can expect.",
    impact: "low",
    options: ["Local courier partners", "Restaurant staff", "In-house couriers"],
  },
];

export const DEMO_ANSWERS: Answer[] = [
  { decisionId: "demo-audience", topic: "Target customers", impact: "high", value: "Office workers" },
  { decisionId: "demo-restaurant-tools", topic: "Restaurant operations", impact: "medium", value: "Restaurant dashboard" },
  { decisionId: "demo-delivery", topic: "Delivery model", impact: "low", value: "Local courier partners" },
];

export function getDemoAnalysis(): Analysis {
  return {
    extracted: [
      "A meal delivery service for local restaurants",
      "Busy residents want fresh meals and reliable delivery",
    ],
    missing: demoDecisions.map((decision) => ({ ...decision, options: [...decision.options] })),
  };
}

export function getDemoNextQuestion(answers: Answer[], remaining: Decision[]) {
  const answeredIds = new Set(answers.map((answer) => answer.decisionId));
  const unanswered = remaining.filter((decision) => !answeredIds.has(decision.id));

  return {
    next: unanswered[0] ?? null,
    remaining: unanswered.slice(1),
  };
}

export function createDemoScope(idea: string, answers: Answer[]): ScopeDocument {
  const audience = answers.find((answer) => answer.decisionId === "demo-audience")?.value;
  const summary = idea.trim()
    ? `Starter scope for: ${idea.trim().replace(/\s+/g, " ").slice(0, 180)}`
    : "A neighborhood meal delivery service connecting local restaurants with busy residents.";

  return {
    summary,
    goals: [
      `Make it easy for ${audience || "local residents"} to discover and order meals from nearby restaurants.`,
      "Help restaurants manage menus and incoming orders reliably.",
      "Provide transparent delivery updates from checkout through arrival.",
    ],
    features: [
      { name: "Restaurant discovery", description: "Browse nearby restaurants, menus, and estimated delivery times.", priority: "High" },
      { name: "Ordering and checkout", description: "Place and pay for an order with clear fees and delivery details.", priority: "High" },
      { name: "Restaurant dashboard", description: "Update menus and accept or manage incoming orders.", priority: "Medium" },
      { name: "Delivery tracking", description: "Show order status and useful delivery updates.", priority: "Medium" },
    ],
    outOfScope: ["Operating a restaurant or preparing meals", "National delivery coverage at launch"],
    assumptions: ["The service launches in one local area.", "Restaurants are responsible for accurate menu and availability information."],
    risks: ["Delivery availability may vary by location and time.", "Restaurant order volume may fluctuate during the initial launch."],
    deliverables: ["Customer ordering experience", "Restaurant order-management dashboard", "Initial local launch plan"],
    suggestedPhases: [
      { name: "Validate", description: "Confirm launch area, restaurant needs, and delivery coverage." },
      { name: "Build the core experience", description: "Implement discovery, ordering, restaurant tools, and delivery updates." },
      { name: "Pilot locally", description: "Launch with a small restaurant group and refine the workflow." },
    ],
  };
}
