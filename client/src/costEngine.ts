
import { models } from "./data/models";

export type CostWorkload = {
  id: number;
  name: string;
  task?: string;
  qualityRequirement?: "high" | "medium" | "low";
  repeatedPrefixPercent?: number;
  batchEligiblePercent?: number;
  provider: string;
  model: string;
  requests: number;
  inputTokens: number;
  outputTokens: number;
};

export function calculateWorkloadCost(workload: CostWorkload) {
  const selectedModel = models.find(
    (item) =>
      item.provider === workload.provider &&
      item.name === workload.model
  );

  if (!selectedModel) return 0;

  const requests = Math.max(0, workload.requests);
  const inputTokens = Math.max(0, workload.inputTokens);
  const outputTokens = Math.max(0, workload.outputTokens);

  const inputCost =
    (requests * inputTokens * selectedModel.inputPrice) / 1_000_000;

  const outputCost =
    (requests * outputTokens * selectedModel.outputPrice) / 1_000_000;

  return inputCost + outputCost;
}

export function calculateTotalCost(workloads: CostWorkload[]) {
  return workloads.reduce(
    (total, workload) => total + calculateWorkloadCost(workload),
    0
  );
}

export function calculateBatchSavings(workload: CostWorkload) {
  const currentCost = calculateWorkloadCost(workload);

  const eligiblePercent = Math.min(
    100,
    Math.max(0, workload.batchEligiblePercent ?? 0)
  );

  // Assumption: eligible batch requests receive a 50% discount.
  // This is an illustrative estimate, not a guaranteed provider rate.
  const assumedDiscount = 0.5;

  const batchSavings =
    currentCost * (eligiblePercent / 100) * assumedDiscount;

  return {
    currentCost,
    batchSavings,
    optimizedCost: currentCost - batchSavings,
  };
}

export function calculateTotalBatchSavings(workloads: CostWorkload[]) {
  return workloads.reduce(
    (total, workload) =>
      total + calculateBatchSavings(workload).batchSavings,
    0
  );
}

export function calculateCacheSavings(workload: CostWorkload) {
  const selectedModel = models.find(
    (item) =>
      item.provider === workload.provider &&
      item.name === workload.model
  );

  if (!selectedModel) return 0;

  const requests = Math.max(0, workload.requests);
  const inputTokens = Math.max(0, workload.inputTokens);

  const inputCost =
    (requests * inputTokens * selectedModel.inputPrice) / 1_000_000;

  const repeatedPrefixPercent = Math.min(
    100,
    Math.max(0, workload.repeatedPrefixPercent ?? 0)
  );

  const batchEligiblePercent = Math.min(
    100,
    Math.max(0, workload.batchEligiblePercent ?? 0)
  );

  // Illustrative assumptions, not guaranteed provider discounts.
  const assumedCacheDiscount = 0.9;

  // Exclude batch-eligible requests to avoid overlapping savings.
  const nonBatchShare = 1 - batchEligiblePercent / 100;

  return (
    inputCost *
    (repeatedPrefixPercent / 100) *
    nonBatchShare *
    assumedCacheDiscount
  );
}

export function calculateTotalCacheSavings(workloads: CostWorkload[]) {
  return workloads.reduce(
    (total, workload) => total + calculateCacheSavings(workload),
    0
  );
}
