
import { pricingByProvider } from "./pricing";
import type { Workload } from "./costCalculator";

export function getTop3Models(workload: Workload) {
    const models = pricingByProvider[workload.provider];

    if (!models) return [];

    const currentPricing = models[workload.model];

    if (!currentPricing) return [];

    const taskGuidance: Record<string, string> = {
        "Chat": "Balanced tier generally suitable",
        "Classification / Extraction": "Budget tier may be sufficient",
        "Summarization": "Balanced tier generally suitable",
        "Code Generation": "Balanced or Frontier tier may be suitable",
        "RAG / Q&A": "Balanced tier generally suitable",
        "Agentic": "Frontier or Balanced tier may be suitable",
    };

    const requiresFrontier =
        workload.quality === "Must stay frontier";

    const recommendations = Object.entries(models)
        .map(([modelName, pricing]) => {
            const totalInputTokens =
                workload.requests * workload.inputTokens;

            const totalOutputTokens =
                workload.requests * workload.outputTokens;

            const cachedTokens =
                totalInputTokens *
                (Math.min(100, Math.max(0, workload.prefixShare)) / 100);

            const normalTokens =
                totalInputTokens - cachedTokens;

            const inputCost =
                normalTokens * pricing.inputPrice / 1_000_000;

            const cachedInputCost =
                cachedTokens *
                (pricing.cachedInputPrice ?? pricing.inputPrice) /
                1_000_000;

            const outputCost =
                totalOutputTokens * pricing.outputPrice / 1_000_000;

            const monthlyCost =
                inputCost + cachedInputCost + outputCost;

            return {
                model: modelName,
                monthlyCost: Math.max(0, monthlyCost),
                isCurrent: modelName === workload.model,

                qualityNote: requiresFrontier
                    ? "Frontier quality required. Verify model capability before switching."
                    : workload.quality === "Cheapest that works"
                        ? "Cost-focused option. Test quality before production."
                        : "Compare quality and cost before switching.",

                taskNote:
                    taskGuidance[workload.taskType] ??
                    "Review model suitability for this task.",
            };
        })
        .sort((a, b) => a.monthlyCost - b.monthlyCost);

    // Keep the current model among displayed options when possible.
    if (!recommendations.some((item) => item.isCurrent)) {
        return recommendations.slice(0, 3);
    }

    const topThree = recommendations.slice(0, 3);

    if (!topThree.some((item) => item.isCurrent)) {
        topThree[2] = recommendations.find((item) => item.isCurrent)!;
    }

    return topThree.sort((a, b) => a.monthlyCost - b.monthlyCost);
}
