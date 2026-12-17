
import type { AIModel, Provider } from "../types";

export const providers: Provider[] = [
  "OpenAI",
  "Anthropic",
  "Google",
  "Mistral",
  "DeepSeek",
  "Groq",
];

export const models: AIModel[] = [
  // OpenAI
  { id: "gpt-4.1", name: "GPT-4.1", provider: "OpenAI", tier: 3, inputPrice: 2, outputPrice: 8, cacheReadPrice: 0.5, batchDiscount: 0.5, description: "Advanced reasoning and complex tasks" },
  { id: "gpt-4.1-mini", name: "GPT-4.1 mini", provider: "OpenAI", tier: 2, inputPrice: 0.4, outputPrice: 1.6, cacheReadPrice: 0.1, batchDiscount: 0.5, description: "Balanced speed and quality" },
  { id: "gpt-4.1-nano", name: "GPT-4.1 nano", provider: "OpenAI", tier: 1, inputPrice: 0.1, outputPrice: 0.4, cacheReadPrice: 0.025, batchDiscount: 0.5, description: "Simple high-volume tasks" },

  // Anthropic
  { id: "claude-sonnet-4", name: "Claude Sonnet 4", provider: "Anthropic", tier: 3, inputPrice: 3, outputPrice: 15, cacheReadPrice: 0.3, batchDiscount: 0.5, description: "Strong coding and reasoning" },
  { id: "claude-haiku-4-5", name: "Claude Haiku 4.5", provider: "Anthropic", tier: 2, inputPrice: 1, outputPrice: 5, cacheReadPrice: 0.1, batchDiscount: 0.5, description: "Fast and efficient" },
  { id: "claude-haiku-3-5", name: "Claude Haiku 3.5", provider: "Anthropic", tier: 1, inputPrice: 0.8, outputPrice: 4, cacheReadPrice: 0.08, batchDiscount: 0.5, description: "Lightweight tasks" },

  // Google
  { id: "gemini-2.5-pro", name: "Gemini 2.5 Pro", provider: "Google", tier: 3, inputPrice: 1.25, outputPrice: 10, cacheReadPrice: 0.3125, batchDiscount: 0.5, description: "Advanced reasoning" },
  { id: "gemini-2.5-flash", name: "Gemini 2.5 Flash", provider: "Google", tier: 2, inputPrice: 0.3, outputPrice: 2.5, cacheReadPrice: 0.075, batchDiscount: 0.5, description: "Fast general-purpose model" },
  { id: "gemini-2.5-flash-lite", name: "Gemini 2.5 Flash Lite", provider: "Google", tier: 1, inputPrice: 0.1, outputPrice: 0.4, cacheReadPrice: 0.025, batchDiscount: 0.5, description: "Low-cost high-volume tasks" },

  // Mistral
  { id: "mistral-large", name: "Mistral Large", provider: "Mistral", tier: 3, inputPrice: 2, outputPrice: 6, cacheReadPrice: 2, batchDiscount: 0, description: "Complex reasoning" },
  { id: "mistral-medium", name: "Mistral Medium", provider: "Mistral", tier: 2, inputPrice: 0.4, outputPrice: 2, cacheReadPrice: 0.4, batchDiscount: 0, description: "General-purpose tasks" },
  { id: "ministral-3b", name: "Ministral 3B", provider: "Mistral", tier: 1, inputPrice: 0.1, outputPrice: 0.1, cacheReadPrice: 0.1, batchDiscount: 0, description: "Small and efficient" },

  // DeepSeek
  { id: "deepseek-reasoner", name: "DeepSeek Reasoner", provider: "DeepSeek", tier: 3, inputPrice: 0.55, outputPrice: 2.19, cacheReadPrice: 0.14, batchDiscount: 0, description: "Reasoning-focused model" },
  { id: "deepseek-chat", name: "DeepSeek Chat", provider: "DeepSeek", tier: 2, inputPrice: 0.28, outputPrice: 0.42, cacheReadPrice: 0.028, batchDiscount: 0, description: "General chat" },
  { id: "deepseek-small", name: "DeepSeek small (demo)", provider: "DeepSeek", tier: 1, inputPrice: 0.1, outputPrice: 0.2, cacheReadPrice: 0.01, batchDiscount: 0, description: "Illustrative small-model entry; verify availability" },

  // Groq hosted open-weight models
  { id: "llama-3.3-70b", name: "Llama 3.3 70B", provider: "Groq", tier: 3, inputPrice: 0.59, outputPrice: 0.79, cacheReadPrice: 0.59, batchDiscount: 0, description: "Hosted open-weight model" },
  { id: "llama-3.1-8b", name: "Llama 3.1 8B", provider: "Groq", tier: 2, inputPrice: 0.05, outputPrice: 0.08, cacheReadPrice: 0.05, batchDiscount: 0, description: "Fast hosted open-weight model" },
  { id: "llama-3.2-3b", name: "Llama 3.2 3B", provider: "Groq", tier: 1, inputPrice: 0.06, outputPrice: 0.06, cacheReadPrice: 0.06, batchDiscount: 0, description: "Small hosted open-weight model" },
];

export const getModel = (id: string) =>
  models.find((model) => model.id === id) ?? models[0];
