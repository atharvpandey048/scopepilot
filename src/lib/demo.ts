import type { Analysis, Answer, Decision, ScopeDocument, ScopeLanguage } from "@/lib/types";

const demoIdeaEnglish =
  "A neighborhood meal delivery app connecting local restaurants with busy residents who want fresh meals and reliable delivery.";
const demoIdeaHindi =
  "एक स्थानीय भोजन डिलीवरी ऐप, जो आसपास के रेस्टोरेंट को ताज़ा खाना और भरोसेमंद डिलीवरी चाहने वाले व्यस्त लोगों से जोड़ता है।";

export const DEMO_QUESTION_DELAY_MS = 650;

export function getDemoIdea(language: ScopeLanguage) {
  return language === "hi" ? demoIdeaHindi : demoIdeaEnglish;
}

export function getDemoNotice(language: ScopeLanguage) {
  return language === "hi"
    ? "डेमो मोड: नमूना जवाब और परियोजना योजना इसी ऐप में तैयार हो रहे हैं। कोई AI API अनुरोध नहीं भेजा गया।"
    : "Demo mode: sample answers and a prepared scope are running locally. No AI API requests were made.";
}

export function getAIFallbackNotice(language: ScopeLanguage) {
  return language === "hi"
    ? "AI सेवा अभी उपलब्ध नहीं है, इसलिए ScopePilot ने तैयार नमूना जानकारी दी है। आप आगे बढ़ सकते हैं या बाद में फिर कोशिश कर सकते हैं।"
    : "AI generation is temporarily unavailable, so ScopePilot used prepared sample guidance. You can continue and try again later.";
}

const demoDecisionsEnglish: Decision[] = [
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

const demoDecisionsHindi: Decision[] = [
  {
    id: "demo-audience",
    topic: "लक्षित ग्राहक",
    question: "शुरुआत में यह सेवा किन लोगों पर ध्यान दे?",
    why: "पहले लक्षित ग्राहक तय करते हैं कि ऑर्डर करने का अनुभव, डिलीवरी विकल्प और शुरुआती प्राथमिकताएँ कैसी होंगी।",
    impact: "high",
    options: ["ऑफिस में काम करने वाले लोग", "परिवार", "विद्यार्थी"],
  },
  {
    id: "demo-restaurant-tools",
    topic: "रेस्टोरेंट संचालन",
    question: "रेस्टोरेंट मेन्यू और नए ऑर्डर कैसे संभालें?",
    why: "स्पष्ट ऑर्डर प्रक्रिया से मेन्यू सही रहता है और ऑर्डर छूटने की संभावना कम होती है।",
    impact: "medium",
    options: ["रेस्टोरेंट डैशबोर्ड", "स्टाफ द्वारा अपडेट", "POS इंटीग्रेशन"],
  },
  {
    id: "demo-delivery",
    topic: "डिलीवरी व्यवस्था",
    question: "खाना ग्राहकों तक कौन पहुँचाएगा?",
    why: "डिलीवरी व्यवस्था लागत, सेवा क्षेत्र और ग्राहकों को मिलने वाली भरोसेमंद सेवा तय करती है।",
    impact: "low",
    options: ["स्थानीय कूरियर पार्टनर", "रेस्टोरेंट का स्टाफ", "अपनी डिलीवरी टीम"],
  },
];

const demoAnswersEnglish: Answer[] = [
  { decisionId: "demo-audience", topic: "Target customers", impact: "high", value: "Office workers" },
  { decisionId: "demo-restaurant-tools", topic: "Restaurant operations", impact: "medium", value: "Restaurant dashboard" },
  { decisionId: "demo-delivery", topic: "Delivery model", impact: "low", value: "Local courier partners" },
];

const demoAnswersHindi: Answer[] = [
  { decisionId: "demo-audience", topic: "लक्षित ग्राहक", impact: "high", value: "ऑफिस में काम करने वाले लोग" },
  { decisionId: "demo-restaurant-tools", topic: "रेस्टोरेंट संचालन", impact: "medium", value: "रेस्टोरेंट डैशबोर्ड" },
  { decisionId: "demo-delivery", topic: "डिलीवरी व्यवस्था", impact: "low", value: "स्थानीय कूरियर पार्टनर" },
];

export function getDemoAnswers(language: ScopeLanguage) {
  return language === "hi" ? demoAnswersHindi : demoAnswersEnglish;
}

export function getDemoAnalysis(language: ScopeLanguage): Analysis {
  const decisions = language === "hi" ? demoDecisionsHindi : demoDecisionsEnglish;
  return {
    extracted: language === "hi"
      ? ["स्थानीय रेस्टोरेंट से भोजन डिलीवरी सेवा", "व्यस्त लोगों के लिए ताज़ा खाना और भरोसेमंद डिलीवरी"]
      : ["A meal delivery service for local restaurants", "Busy residents want fresh meals and reliable delivery"],
    missing: decisions.map((decision) => ({ ...decision, options: [...decision.options] })),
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

export function createDemoScope(idea: string, answers: Answer[], language: ScopeLanguage): ScopeDocument {
  const audience = answers.find((answer) => answer.decisionId === "demo-audience")?.value;
  if (language === "hi") {
    return {
      summary: idea.trim()
        ? `प्रारंभिक परियोजना योजना: ${idea.trim().replace(/\s+/g, " ").slice(0, 180)}`
        : "स्थानीय रेस्टोरेंट को व्यस्त लोगों से जोड़ने वाली भोजन डिलीवरी सेवा।",
      goals: [
        `${audience || "स्थानीय लोगों"} के लिए आसपास के रेस्टोरेंट से खाना खोजना और ऑर्डर करना आसान बनाना।`,
        "रेस्टोरेंट को मेन्यू और नए ऑर्डर भरोसेमंद तरीके से संभालने में मदद करना।",
        "ऑर्डर से डिलीवरी तक ग्राहकों को स्थिति की स्पष्ट जानकारी देना।",
      ],
      features: [
        { name: "रेस्टोरेंट खोज", description: "आसपास के रेस्टोरेंट, मेन्यू और अनुमानित डिलीवरी समय देखें।", priority: "उच्च" },
        { name: "ऑर्डर और भुगतान", description: "स्पष्ट शुल्क और डिलीवरी जानकारी के साथ ऑर्डर दें और भुगतान करें।", priority: "उच्च" },
        { name: "रेस्टोरेंट डैशबोर्ड", description: "मेन्यू अपडेट करें और नए ऑर्डर स्वीकार या प्रबंधित करें।", priority: "मध्यम" },
        { name: "डिलीवरी ट्रैकिंग", description: "ऑर्डर की स्थिति और डिलीवरी से जुड़े अपडेट देखें।", priority: "मध्यम" },
      ],
      outOfScope: ["रेस्टोरेंट चलाना या खाना तैयार करना", "शुरुआत में देशभर में डिलीवरी"],
      assumptions: ["सेवा की शुरुआत एक स्थानीय क्षेत्र से होगी।", "रेस्टोरेंट मेन्यू और उपलब्धता की सही जानकारी देंगे।"],
      risks: ["डिलीवरी की उपलब्धता स्थान और समय के अनुसार बदल सकती है।", "शुरुआत में ऑर्डर की संख्या में उतार-चढ़ाव हो सकता है।"],
      deliverables: ["ग्राहकों के लिए ऑर्डर अनुभव", "रेस्टोरेंट के लिए ऑर्डर प्रबंधन डैशबोर्ड", "स्थानीय शुरुआत की योजना"],
      suggestedPhases: [
        { name: "सत्यापन", description: "शुरुआती क्षेत्र, रेस्टोरेंट की ज़रूरतें और डिलीवरी कवरेज तय करें।" },
        { name: "मुख्य अनुभव बनाएँ", description: "खोज, ऑर्डर, रेस्टोरेंट टूल और डिलीवरी अपडेट तैयार करें।" },
        { name: "स्थानीय पायलट", description: "कुछ रेस्टोरेंट के साथ शुरुआत करें और प्रक्रिया बेहतर बनाएँ।" },
      ],
    };
  }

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
