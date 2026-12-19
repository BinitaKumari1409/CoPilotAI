
import { pricingByProvider } from "./pricing";
import type { Workload } from "./costCalculator";

export function getTop3Models(workload: Workload) {
    const models = pricingByProvider[workload.provider];

    if (!models) return [];

    const currentPricing = models[workload.model];

    if (!currentPricing) return [];

    const requiresHighQuality =
        workload.quality.toLowerCase() === "high";

    const recommendations = Object.entries(models)
        .map(([modelName, pricing]) => {
            const inputCost =
                workload.requests *
                workload.inputTokens *
                pricing.inputPrice / 1_000_000;

            const outputCost =
                workload.requests *
                workload.outputTokens *
                pricing.outputPrice / 1_000_000;

            const cachedTokens =
                workload.requests *
                workload.inputTokens *
                (workload.prefixShare / 100);

            const cacheSavings =
                pricing.cachedInputPrice !== undefined
                    ? cachedTokens *
                    (pricing.inputPrice - pricing.cachedInputPrice) /
                    1_000_000
                    : 0;

            const monthlyCost =
                inputCost + outputCost - cacheSavings;

            return {
                model: modelName,
                monthlyCost: Math.max(0, monthlyCost),
                isCurrent: modelName === workload.model,
                qualityNote: requiresHighQuality
                    ? "Check high-quality performance before switching"
                    : "Suitable for cost comparison",
            };
        })
        .sort((a, b) => a.monthlyCost - b.monthlyCost);

    return recommendations.slice(0, 3);
}
