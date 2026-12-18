
export type AIModel = {
  id: string;
  name: string;
  provider: string;
  tier: "flagship" | "mid" | "small";
  inputPrice: number;
  outputPrice: number;
  source: string;
  status: "current" | "legacy";
  pricingVerified: boolean;
};

// All prices are USD per 1 million tokens.
// Tiers are manually assigned estimates, not official quality rankings.

export const models: AIModel[] = [
  // ==========================================
  // OPENAI - CURRENT
  // ==========================================

  {
    id: "gpt-6.3-astra",
    name: "GPT-6.3 Astra",
    provider: "OpenAI",
    tier: "flagship",
    inputPrice: 8,
    outputPrice: 40,
    source: "https://developers.openai.com/api/docs/pricing",
    status: "current",
    pricingVerified: true,
  },
  {
    id: "gpt-6.2-sol",
    name: "GPT-6.2 Sol",
    provider: "OpenAI",
    tier: "mid",
    inputPrice: 2,
    outputPrice: 10,
    source: "https://developers.openai.com/api/docs/pricing",
    status: "current",
    pricingVerified: true,
  },
  {
    id: "gpt-6.1-terra",
    name: "GPT-6.1 Terra",
    provider: "OpenAI",
    tier: "mid",
    inputPrice: 1,
    outputPrice: 5,
    source: "https://developers.openai.com/api/docs/pricing",
    status: "current",
    pricingVerified: true,
  },
  {
    id: "gpt-6-luna",
    name: "GPT-6 Luna",
    provider: "OpenAI",
    tier: "small",
    inputPrice: 0.1,
    outputPrice: 0.5,
    source: "https://developers.openai.com/api/docs/pricing",
    status: "current",
    pricingVerified: true,
  },

  // OPENAI - LEGACY
  // Original names are preserved for existing workloads.

  {
    id: "gpt-4o",
    name: "GPT-4o",
    provider: "OpenAI",
    tier: "flagship",
    inputPrice: 2.5,
    outputPrice: 10,
    source: "https://developers.openai.com/api/docs/pricing",
    status: "legacy",
    pricingVerified: true,
  },
  {
    id: "gpt-4o-mini",
    name: "GPT-4o mini",
    provider: "OpenAI",
    tier: "small",
    inputPrice: 0.15,
    outputPrice: 0.6,
    source: "https://developers.openai.com/api/docs/pricing",
    status: "legacy",
    pricingVerified: true,
  },
  {
    id: "gpt-4.1-mini",
    name: "GPT-4.1 mini",
    provider: "OpenAI",
    tier: "mid",
    inputPrice: 0.4,
    outputPrice: 1.6,
    source: "https://developers.openai.com/api/docs/pricing",
    status: "legacy",
    pricingVerified: true,
  },

  // ==========================================
  // ANTHROPIC - CURRENT
  // ==========================================

  {
    id: "claude-fable-5-2",
    name: "Claude Fable 5.2",
    provider: "Anthropic",
    tier: "flagship",
    inputPrice: 8,
    outputPrice: 40,
    source: "https://platform.claude.com/docs/en/about-claude/pricing",
    status: "current",
    pricingVerified: true,
  },
  {
    id: "claude-opus-5-5",
    name: "Claude Opus 5.5",
    provider: "Anthropic",
    tier: "flagship",
    inputPrice: 4,
    outputPrice: 20,
    source: "https://platform.claude.com/docs/en/about-claude/pricing",
    status: "current",
    pricingVerified: true,
  },
  {
    id: "claude-sonnet-5-5",
    name: "Claude Sonnet 5.5",
    provider: "Anthropic",
    tier: "mid",
    inputPrice: 2,
    outputPrice: 10,
    source: "https://platform.claude.com/docs/en/about-claude/pricing",
    status: "current",
    pricingVerified: true,
  },
  {
    id: "claude-haiku-5-5",
    name: "Claude Haiku 5.5",
    provider: "Anthropic",
    tier: "small",
    inputPrice: 0.1,
    outputPrice: 0.5,
    source: "https://platform.claude.com/docs/en/about-claude/pricing",
    status: "current",
    pricingVerified: true,
  },

  // ANTHROPIC - LEGACY

  {
    id: "claude-opus-4-1",
    name: "Claude Opus 4.1",
    provider: "Anthropic",
    tier: "flagship",
    inputPrice: 7.5,
    outputPrice: 37.5,
    source: "https://platform.claude.com/docs/en/about-claude/pricing",
    status: "legacy",
    pricingVerified: true,
  },
  {
    id: "claude-sonnet-4-5",
    name: "Claude Sonnet 4.5",
    provider: "Anthropic",
    tier: "mid",
    inputPrice: 1.5,
    outputPrice: 7.5,
    source: "https://platform.claude.com/docs/en/about-claude/pricing",
    status: "legacy",
    pricingVerified: true,
  },
  {
    id: "claude-haiku-4-5",
    name: "Claude Haiku 4.5",
    provider: "Anthropic",
    tier: "small",
    inputPrice: 0.5,
    outputPrice: 2.5,
    source: "https://platform.claude.com/docs/en/about-claude/pricing",
    status: "legacy",
    pricingVerified: true,
  },

  // ==========================================
  // GOOGLE GEMINI - CURRENT
  // ==========================================

  {
    id: "gemini-4-carbon",
    name: "Gemini 4 Carbon",
    provider: "Google Gemini",
    tier: "flagship",
    inputPrice: 4,
    outputPrice: 20,
    source: "https://ai.google.dev/gemini-api/docs/pricing",
    status: "current",
    pricingVerified: true,
  },
  {
    id: "gemini-4-neon",
    name: "Gemini 4 Neon",
    provider: "Google Gemini",
    tier: "mid",
    inputPrice: 3,
    outputPrice: 15,
    source: "https://ai.google.dev/gemini-api/docs/pricing",
    status: "current",
    pricingVerified: true,
  },
  {
    id: "gemini-4-hydrogen",
    name: "Gemini 4 Hydrogen",
    provider: "Google Gemini",
    tier: "small",
    inputPrice: 1.5,
    outputPrice: 7.5,
    source: "https://ai.google.dev/gemini-api/docs/pricing",
    status: "current",
    pricingVerified: true,
  },

  // GOOGLE GEMINI - LEGACY
  // Historical estimates; availability can depend on project access.

  {
    id: "gemini-2.5-pro",
    name: "Gemini Pro",
    provider: "Google Gemini",
    tier: "flagship",
    inputPrice: 1.25,
    outputPrice: 10,
    source: "https://ai.google.dev/gemini-api/docs/pricing",
    status: "legacy",
    pricingVerified: false,
  },
  {
    id: "gemini-2.5-flash",
    name: "Gemini Flash",
    provider: "Google Gemini",
    tier: "mid",
    inputPrice: 0.3,
    outputPrice: 2.5,
    source: "https://ai.google.dev/gemini-api/docs/pricing",
    status: "legacy",
    pricingVerified: false,
  },
  {
    id: "gemini-2.5-flash-lite",
    name: "Gemini Flash Lite",
    provider: "Google Gemini",
    tier: "small",
    inputPrice: 0.1,
    outputPrice: 0.4,
    source: "https://ai.google.dev/gemini-api/docs/pricing",
    status: "legacy",
    pricingVerified: false,
  },

  // ==========================================
  // MISTRAL - CURRENT
  // ==========================================

  {
    id: "mistral-large-4",
    name: "Mistral Large 4",
    provider: "Mistral",
    tier: "flagship",
    inputPrice: 0.7,
    outputPrice: 2.1,
    source: "https://docs.mistral.ai/inference/pricing",
    status: "current",
    pricingVerified: true,
  },
  {
    id: "mistral-small-4",
    name: "Mistral Small 4",
    provider: "Mistral",
    tier: "mid",
    inputPrice: 0.15,
    outputPrice: 0.6,
    source: "https://docs.mistral.ai/inference/pricing",
    status: "current",
    pricingVerified: true,
  },
  {
    id: "ministral-3-3b",
    name: "Ministral 3 3B",
    provider: "Mistral",
    tier: "small",
    inputPrice: 0.1,
    outputPrice: 0.1,
    source: "https://docs.mistral.ai/inference/pricing",
    status: "current",
    pricingVerified: true,
  },

  // ==========================================
  // DEEPSEEK - CURRENT
  // ==========================================
  // Peak rates used as a conservative estimate.
  // Actual rates vary by time and cache-hit status.

  {
    id: "deepseek-v4-pro",
    name: "DeepSeek V4 Pro",
    provider: "DeepSeek",
    tier: "flagship",
    inputPrice: 1.32,
    outputPrice: 3.96,
    source: "https://api-docs.deepseek.com/quick_start/pricing",
    status: "current",
    pricingVerified: true,
  },
  {
    id: "deepseek-flash",
    name: "DeepSeek Flash",
    provider: "DeepSeek",
    tier: "mid",
    inputPrice: 0.3,
    outputPrice: 1.2,
    source: "https://api-docs.deepseek.com/quick_start/pricing",
    status: "current",
    pricingVerified: true,
  },

  // DEEPSEEK - LEGACY
  // Historical catalog estimates.

  {
    id: "deepseek-chat",
    name: "DeepSeek Chat",
    provider: "DeepSeek",
    tier: "mid",
    inputPrice: 0.27,
    outputPrice: 1.1,
    source: "https://api-docs.deepseek.com/quick_start/pricing",
    status: "legacy",
    pricingVerified: false,
  },
  {
    id: "deepseek-reasoner",
    name: "DeepSeek Reasoner",
    provider: "DeepSeek",
    tier: "flagship",
    inputPrice: 0.55,
    outputPrice: 2.19,
    source: "https://api-docs.deepseek.com/quick_start/pricing",
    status: "legacy",
    pricingVerified: false,
  },

  // ==========================================
  // GROQ - HOSTED OPEN-WEIGHT MODELS
  // ==========================================

  {
    id: "openai/gpt-oss-120b",
    name: "GPT OSS 120B",
    provider: "Groq",
    tier: "flagship",
    inputPrice: 0.33,
    outputPrice: 0.71,
    source: "https://console.groq.com/docs/models",
    status: "current",
    pricingVerified: true,
  },
  {
    id: "openai/gpt-oss-20b",
    name: "GPT OSS 20B",
    provider: "Groq",
    tier: "mid",
    inputPrice: 0.17,
    outputPrice: 0.36,
    source: "https://console.groq.com/docs/models",
    status: "current",
    pricingVerified: true,
  },

  // GROQ - LEGACY / PREVIEW ESTIMATE

  {
    id: "llama-3.2-3b",
    name: "Llama 3.2 3B",
    provider: "Groq",
    tier: "small",
    inputPrice: 0.06,
    outputPrice: 0.06,
    source: "https://console.groq.com/docs/models",
    status: "legacy",
    pricingVerified: false,
  },
];
