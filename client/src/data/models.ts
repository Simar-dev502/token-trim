
export type AIModel = {
  id: string;
  name: string;
  provider: string;
  tier: "flagship" | "mid" | "small";
  inputPrice: number;
  outputPrice: number;
  source: string;
};

export const models: AIModel[] = [
  // OpenAI
  { id: "gpt-4o", name: "GPT-4o", provider: "OpenAI", tier: "flagship", inputPrice: 2.5, outputPrice: 10, source: "https://platform.openai.com/pricing/" },
  { id: "gpt-4o-mini", name: "GPT-4o mini", provider: "OpenAI", tier: "small", inputPrice: 0.15, outputPrice: 0.6, source: "https://platform.openai.com/pricing/" },
  { id: "gpt-4.1-mini", name: "GPT-4.1 mini", provider: "OpenAI", tier: "mid", inputPrice: 0.4, outputPrice: 1.6, source: "https://platform.openai.com/pricing/" },

  // Anthropic
  { id: "claude-opus", name: "Claude Opus", provider: "Anthropic", tier: "flagship", inputPrice: 5, outputPrice: 25, source: "https://platform.claude.com/docs/en/about-claude/pricing" },
  { id: "claude-sonnet", name: "Claude Sonnet", provider: "Anthropic", tier: "mid", inputPrice: 3, outputPrice: 15, source: "https://platform.claude.com/docs/en/about-claude/pricing" },
  { id: "claude-haiku", name: "Claude Haiku", provider: "Anthropic", tier: "small", inputPrice: 1, outputPrice: 5, source: "https://platform.claude.com/docs/en/about-claude/pricing" },

  // Google Gemini — verify current model rates before production use
  { id: "gemini-pro", name: "Gemini Pro", provider: "Google Gemini", tier: "flagship", inputPrice: 1.25, outputPrice: 10, source: "https://ai.google.dev/gemini-api/docs/pricing" },
  { id: "gemini-flash", name: "Gemini Flash", provider: "Google Gemini", tier: "mid", inputPrice: 0.3, outputPrice: 2.5, source: "https://ai.google.dev/gemini-api/docs/pricing" },
  { id: "gemini-flash-lite", name: "Gemini Flash Lite", provider: "Google Gemini", tier: "small", inputPrice: 0.1, outputPrice: 0.4, source: "https://ai.google.dev/gemini-api/docs/pricing" },

  // Mistral
  { id: "mistral-large", name: "Mistral Large 4", provider: "Mistral", tier: "flagship", inputPrice: 0.7, outputPrice: 2.1, source: "https://docs.mistral.ai/inference/pricing" },
  { id: "mistral-small", name: "Mistral Small 4", provider: "Mistral", tier: "mid", inputPrice: 0.15, outputPrice: 0.6, source: "https://docs.mistral.ai/inference/pricing" },
  { id: "ministral-3b", name: "Ministral 3 3B", provider: "Mistral", tier: "small", inputPrice: 0.1, outputPrice: 0.1, source: "https://docs.mistral.ai/inference/pricing" },

  // DeepSeek — verify current official rate card
  { id: "deepseek-pro", name: "DeepSeek Pro", provider: "DeepSeek", tier: "flagship", inputPrice: 0.66, outputPrice: 1.98, source: "https://api-docs.deepseek.com/quick_start/pricing" },
  { id: "deepseek-chat", name: "DeepSeek Chat", provider: "DeepSeek", tier: "mid", inputPrice: 0.27, outputPrice: 1.1, source: "https://api-docs.deepseek.com/quick_start/pricing" },
  { id: "deepseek-small", name: "DeepSeek Flash", provider: "DeepSeek", tier: "small", inputPrice: 0.15, outputPrice: 0.6, source: "https://api-docs.deepseek.com/quick_start/pricing" },

  // Hosted open-weight models on Groq
  { id: "gpt-oss-120b", name: "GPT OSS 120B", provider: "Groq", tier: "flagship", inputPrice: 0.15, outputPrice: 0.6, source: "https://console.groq.com/docs/models" },
  { id: "gpt-oss-20b", name: "GPT OSS 20B", provider: "Groq", tier: "mid", inputPrice: 0.075, outputPrice: 0.3, source: "https://console.groq.com/docs/models" },
  { id: "llama-3.2-3b", name: "Llama 3.2 3B", provider: "Groq", tier: "small", inputPrice: 0.06, outputPrice: 0.06, source: "https://console.groq.com/docs/models" },
];
