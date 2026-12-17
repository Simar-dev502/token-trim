
import { describe, it, expect } from "vitest";
import {
  calculateWorkloadCost,
  calculateBatchSavings,
  calculateCacheSavings,
} from "./costEngine";

const sampleWorkload = {
  id: 1,
  name: "Customer Support",
  task: "Customer support responses",
  qualityRequirement: "high" as const,
  repeatedPrefixPercent: 30,
  batchEligiblePercent: 20,
  provider: "OpenAI",
  model: "GPT-4o",
  requests: 10000,
  inputTokens: 1000,
  outputTokens: 500,
};

describe("TokenTrim Cost Engine", () => {
  it("calculates the correct model cost", () => {
    // GPT-4o: $2.50 input + $10 output per million tokens.
    expect(calculateWorkloadCost(sampleWorkload)).toBeCloseTo(75);
  });

  it("returns zero for zero requests", () => {
    const workload = {
      ...sampleWorkload,
      requests: 0,
    };

    expect(calculateWorkloadCost(workload)).toBe(0);
  });

  it("returns zero for an unknown model", () => {
    const workload = {
      ...sampleWorkload,
      model: "Unknown Model",
    };

    expect(calculateWorkloadCost(workload)).toBe(0);
  });

  it("calculates batch savings using the configured assumption", () => {
    const result = calculateBatchSavings(sampleWorkload);

    // 20% eligible requests × 50% assumed discount × $75.
    expect(result.batchSavings).toBeCloseTo(7.5);
    expect(result.optimizedCost).toBeCloseTo(67.5);
  });

  it("calculates cache savings without overlapping batch-eligible requests", () => {
    // $25 input cost × 30% repeated prefix × 80% non-batch × 90% assumption.
    expect(calculateCacheSavings(sampleWorkload)).toBeCloseTo(5.4);
  });
  it("caps batch eligibility at 100 percent", () => {
  const workload = {
    ...sampleWorkload,
    batchEligiblePercent: 150,
  };

  const result = calculateBatchSavings(workload);

  expect(result.batchSavings).toBeCloseTo(37.5);
});
});
