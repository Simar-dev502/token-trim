
export type Provider =
  | "OpenAI"
  | "Anthropic"
  | "Google"
  | "Mistral"
  | "DeepSeek"
  | "Groq";

export type TaskType =
  | "chat"
  | "classification"
  | "summarization"
  | "code"
  | "rag"
  | "agentic";

export type QualityRequirement =
  | "frontier"
  | "good-enough"
  | "cheapest";

export interface AIModel {
  id: string;
  name: string;
  provider: Provider;
  tier: number;
  inputPrice: number;
  outputPrice: number;
  cacheReadPrice: number;
  batchDiscount: number;
  description: string;
}

export interface Workload {
  id: string;
  name: string;
  provider: Provider;
  modelId: string;
  requests: number;
  inputTokens: number;
  outputTokens: number;
  task: TaskType;
  quality: QualityRequirement;
  repeatedPrefix: number;
  batchShare: number;
}

export interface CostResult {
  workloadId: string;
  currentCost: number;
  optimizedCost: number;
  downgradeSaving: number;
  routingSaving: number;
  cachingSaving: number;
  batchSaving: number;
  meterlineSaving: number;
  recommendation: AIModel;
  alternatives: AIModel[];
}
