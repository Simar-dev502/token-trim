
import { describe, it, expect } from "vitest";
import { intakeResponseSchema } from "./intakeSchema";

const validResponse = {
  workloads: [
    {
      name: "Customer Support",
      task: "Answer customer questions",
      provider: "OpenAI",
      model: "GPT-4o",
      requests: 10000,
      inputTokens: 1000,
      outputTokens: 500,
      qualityRequirement: "high",
      repeatedPrefixPercent: 30,
      batchEligiblePercent: 20,
    },
  ],
};

describe("LLM Intake JSON Validation", () => {
  it("accepts valid structured JSON", () => {
    const result = intakeResponseSchema.safeParse(validResponse);
    expect(result.success).toBe(true);
  });

  it("rejects invalid percentages and missing required fields", () => {
    const invalidResponse = {
      workloads: [
        {
          ...validResponse.workloads[0],
          repeatedPrefixPercent: 150,
          name: "",
        },
      ],
    };

    const result = intakeResponseSchema.safeParse(invalidResponse);
    expect(result.success).toBe(false);
  });
});
