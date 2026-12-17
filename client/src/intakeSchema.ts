
import { z } from "zod";

export const intakeWorkloadSchema = z.object({
  name: z.string().min(1, "Workload name is required"),
  task: z.string().min(1, "Task description is required"),
  provider: z.string().min(1, "Provider is required"),
  model: z.string().min(1, "Model is required"),
  requests: z.number().nonnegative(),
  inputTokens: z.number().nonnegative(),
  outputTokens: z.number().nonnegative(),
  qualityRequirement: z.enum(["high", "medium", "low"]),
  repeatedPrefixPercent: z.number().min(0).max(100),
  batchEligiblePercent: z.number().min(0).max(100),
});

export const intakeResponseSchema = z.object({
  workloads: z.array(intakeWorkloadSchema).min(1),
});

export type IntakeWorkload = z.infer<typeof intakeWorkloadSchema>;
export type IntakeResponse = z.infer<typeof intakeResponseSchema>;
