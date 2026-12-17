
import { models } from "./data/models";
import { calculateWorkloadCost } from "./costEngine";
import type { CostWorkload } from "./costEngine";

const tierRank = {
  flagship: 3,
  mid: 2,
  small: 1,
};

export type OptimizationResult = {
  workloadId: number;
  workloadName: string;
  currentModel: string;
  recommendedModel: string | null;
  currentCost: number;
  recommendedCost: number;
  monthlySavings: number;
  annualSavings: number;
  recommendation: string;
  reason: string;
};

export function optimizeWorkload(
  workload: CostWorkload
): OptimizationResult {
  const currentModel = models.find(
    (model) =>
      model.provider === workload.provider &&
      model.name === workload.model
  );

  const currentCost = calculateWorkloadCost(workload);

  if (!currentModel) {
    return {
      workloadId: workload.id,
      workloadName: workload.name,
      currentModel: workload.model,
      recommendedModel: null,
      currentCost: 0,
      recommendedCost: 0,
      monthlySavings: 0,
      annualSavings: 0,
      recommendation: "Model not found",
      reason: "Select a model from the available model catalog.",
    };
  }

  const quality = workload.qualityRequirement ?? "medium";

  const minimumTier = {
    high: 3,
    medium: 2,
    low: 1,
  }[quality];

  const currentTier = tierRank[currentModel.tier];

  const cheaperModels = models.filter((model) => {
    const isSameProvider = model.provider === currentModel.provider;
    const isLowerTier = tierRank[model.tier] < currentTier;
    const meetsQualityRequirement =
      tierRank[model.tier] >= minimumTier;

    const isCheaper =
      model.inputPrice <= currentModel.inputPrice &&
      model.outputPrice <= currentModel.outputPrice &&
      (model.inputPrice < currentModel.inputPrice ||
        model.outputPrice < currentModel.outputPrice);

    return (
      isSameProvider &&
      isLowerTier &&
      meetsQualityRequirement &&
      isCheaper
    );
  });

  if (cheaperModels.length === 0) {
    return {
      workloadId: workload.id,
      workloadName: workload.name,
      currentModel: currentModel.name,
      recommendedModel: null,
      currentCost,
      recommendedCost: currentCost,
      monthlySavings: 0,
      annualSavings: 0,
      recommendation: "Keep current model",
      reason:
        "No cheaper model satisfies the selected quality requirement. Test alternatives before changing models.",
    };
  }

  const candidates = cheaperModels.map((model) => ({
    model,
    cost: calculateWorkloadCost({
      ...workload,
      model: model.name,
    }),
  }));

  candidates.sort((a, b) => a.cost - b.cost);

  const bestCandidate = candidates[0];
  const monthlySavings = Math.max(
    0,
    currentCost - bestCandidate.cost
  );

  return {
    workloadId: workload.id,
    workloadName: workload.name,
    currentModel: currentModel.name,
    recommendedModel: bestCandidate.model.name,
    currentCost,
    recommendedCost: bestCandidate.cost,
    monthlySavings,
    annualSavings: monthlySavings * 12,
    recommendation: "Consider a lower-tier model",
    reason:
      `This recommendation meets your ${quality} quality tier and has lower listed token prices. Validate output quality before switching.`,
  };
}

export function optimizeWorkloads(workloads: CostWorkload[]) {
  return workloads.map(optimizeWorkload);
}
export type ModelAlternative = {
  provider: string;
  model: string;
  monthlyCost: number;
  monthlySavings: number;
  annualSavings: number;
};

export function getTopModelAlternatives(
  workload: CostWorkload
): ModelAlternative[] {
  const currentModel = models.find(
    (model) =>
      model.provider === workload.provider &&
      model.name === workload.model
  );

  if (!currentModel) return [];

  const currentCost = calculateWorkloadCost(workload);

  const tierRank = {
    flagship: 3,
    mid: 2,
    small: 1,
  };

  const minimumTier = {
    high: 3,
    medium: 2,
    low: 1,
  }[workload.qualityRequirement ?? "medium"];

  return models
    .filter(
      (model) =>
        model.id !== currentModel.id &&
        tierRank[model.tier] >= minimumTier
    )
    .map((model) => {
      const monthlyCost = calculateWorkloadCost({
        ...workload,
        provider: model.provider,
        model: model.name,
      });

      const monthlySavings = currentCost - monthlyCost;

      return {
        provider: model.provider,
        model: model.name,
        monthlyCost,
        monthlySavings,
        annualSavings: monthlySavings * 12,
      };
    })
    .filter((alternative) => alternative.monthlySavings > 0)
    .sort((a, b) => a.monthlyCost - b.monthlyCost)
    .slice(0, 3);
}
