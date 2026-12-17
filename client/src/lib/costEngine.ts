
import { models, getModel } from "../data/models";
import type {
  Workload,
  CostResult,
  AIModel,
} from "../types";

const money = (value: number) => Math.max(0, value);

function calculateModelCost(
  workload: Workload,
  model: AIModel,
  requestShare = 1
) {
  const inputCost =
    workload.requests *
    requestShare *
    workload.inputTokens *
    model.inputPrice / 1_000_000;

  const outputCost =
    workload.requests *
    requestShare *
    workload.outputTokens *
    model.outputPrice / 1_000_000;

  return inputCost + outputCost;
}

function minimumTier(workload: Workload) {
  if (workload.quality === "frontier") return 3;

  if (workload.quality === "cheapest") return 1;

  // Conservative task-based starting assumptions.
  const taskTiers: Record<string, number> = {
    chat: 2,
    classification: 1,
    summarization: 2,
    code: 2,
    rag: 2,
    agentic: 3,
  };

  return taskTiers[workload.task] ?? 2;
}

export function calculateWorkload(
  workload: Workload
): CostResult {
  const currentModel = getModel(workload.modelId);

  const requiredTier = Math.max(
    minimumTier(workload),
    workload.quality === "frontier" ? currentModel.tier : 1
  );

  const alternatives = models
    .filter((model) => model.tier >= requiredTier)
    .sort((a, b) => {
      const costA = calculateModelCost(workload, a);
      const costB = calculateModelCost(workload, b);
      return costA - costB;
    });

  const recommendation =
    alternatives[0] ?? currentModel;

  const currentCost = calculateModelCost(
    workload,
    currentModel
  );

  // Step 1: Downgrade.
  const downgradedCost = calculateModelCost(
    workload,
    recommendation
  );

  const downgradeSaving = money(
    currentCost - downgradedCost
  );

  // Step 2: Route 20% of eligible easy tasks to a
  // smaller model. Only the routed traffic is changed.
  const routingEligible = [
    "classification",
    "summarization",
  ].includes(workload.task);

  const smallModel = models
    .filter((model) => model.tier === 1)
    .sort(
      (a, b) =>
        calculateModelCost(workload, a) -
        calculateModelCost(workload, b)
    )[0];

  const routingShare = routingEligible ? 0.2 : 0;

  const routedCost =
    downgradedCost * (1 - routingShare) +
    calculateModelCost(
      workload,
      smallModel ?? recommendation,
      routingShare
    );

  const routingSaving = money(
    downgradedCost - routedCost
  );

  // Step 3: Caching. Only repeated input prefix tokens
  // are eligible for cache-read pricing.
  const repeatedShare = Math.min(
    100,
    Math.max(0, workload.repeatedPrefix)
  ) / 100;

  const repeatedInputCost =
    workload.requests *
    workload.inputTokens *
    repeatedShare *
    recommendation.inputPrice /
    1_000_000;

  const cacheReadCost =
    workload.requests *
    workload.inputTokens *
    repeatedShare *
    recommendation.cacheReadPrice /
    1_000_000;

  const cachingSaving = money(
    Math.min(
      repeatedInputCost,
      repeatedInputCost - cacheReadCost
    )
  );

  const afterCaching = money(
    routedCost - cachingSaving
  );

  // Step 4: Batch discount on eligible remaining spend.
  const batchShare = Math.min(
    100,
    Math.max(0, workload.batchShare)
  ) / 100;

  const batchSaving = money(
    afterCaching *
    batchShare *
    recommendation.batchDiscount
  );

  const afterBatch = money(
    afterCaching - batchSaving
  );

  // Step 5: Meterline assumed 20% discount.
  const meterlineSaving = afterBatch * 0.20;

  const optimizedCost = money(
    afterBatch - meterlineSaving
  );

  return {
    workloadId: workload.id,
    currentCost,
    optimizedCost,
    downgradeSaving,
    routingSaving,
    cachingSaving,
    batchSaving,
    meterlineSaving,
    recommendation,
    alternatives: alternatives.slice(0, 3),
  };
}

export function calculatePortfolio(
  workloads: Workload[]
) {
  const results = workloads.map(calculateWorkload);

  const total = (key: keyof CostResult) =>
    results.reduce(
      (sum, result) =>
        sum + (typeof result[key] === "number"
          ? result[key] as number
          : 0),
      0
    );

  const currentSpend = total("currentCost");
  const optimizedSpend = total("optimizedCost");

  return {
    results,
    currentSpend,
    optimizedSpend,
    monthlySavings: money(
      currentSpend - optimizedSpend
    ),
    annualSavings: money(
      currentSpend - optimizedSpend
    ) * 12,
    downgradeSaving: total("downgradeSaving"),
    routingSaving: total("routingSaving"),
    cachingSaving: total("cachingSaving"),
    batchSaving: total("batchSaving"),
    meterlineSaving: total("meterlineSaving"),
  };
}
