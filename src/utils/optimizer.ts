
import type { Workload } from "./costCalculator";
import { calculateMonthlyCost } from "./costCalculator";
import { pricingByProvider } from "./pricing";

export function optimizeWorkload(workload: Workload) {
    const models = pricingByProvider[workload.provider];

    if (!models) return null;

    const currentPricing = models[workload.model];

    if (!currentPricing) return null;

    const currentWithoutCaching = calculateMonthlyCost(
        workload,
        {
            inputPrice: currentPricing.inputPrice,
            outputPrice: currentPricing.outputPrice,
        }
    );

    const currentWithCaching = calculateMonthlyCost(
        workload,
        currentPricing
    );

    const requiresHighQuality =
        workload.quality.toLowerCase() === "high";

    let bestModel = workload.model;
    let bestResult = currentWithCaching;

    if (!requiresHighQuality) {
        Object.entries(models).forEach(([modelName, pricing]) => {
            const result = calculateMonthlyCost(workload, pricing);

            if (result.monthlyCost < bestResult.monthlyCost) {
                bestModel = modelName;
                bestResult = result;
            }
        });
    }

    const cachingSavings =
        currentWithoutCaching.monthlyCost -
        currentWithCaching.monthlyCost;

    const modelDowngradeSavings =
        currentWithCaching.monthlyCost -
        bestResult.monthlyCost;

    // Batch processing: demo 20% discount
    const batchShare =
        workload.batchShare !== undefined
            ? Math.min(100, Math.max(0, workload.batchShare)) / 100
            : 0;

    const batchSavings =
        bestResult.monthlyCost * batchShare * 0.20;

    const costAfterBatch =
        bestResult.monthlyCost - batchSavings;

    // Committed capacity: demo 20% discount
    const committedCapacityEligible =
        workload.committedCapacity === "Yes";

    const committedCapacitySavings =
        committedCapacityEligible
            ? costAfterBatch * 0.20
            : 0;

    const optimizedCost =
        costAfterBatch - committedCapacitySavings;

    const monthlySavings =
        currentWithoutCaching.monthlyCost - optimizedCost;

    const savingsPercentage =
        currentWithoutCaching.monthlyCost > 0
            ? (monthlySavings / currentWithoutCaching.monthlyCost) * 100
            : 0;

    return {
        currentModel: workload.model,
        recommendedModel: bestModel,
        currentCost: currentWithoutCaching.monthlyCost,
        optimizedCost,
        monthlySavings,
        yearlySavings: monthlySavings * 12,
        savingsPercentage,

        savingsBreakdown: [
            {
                name: "Prompt Caching",
                amount: cachingSavings,
                status: "Calculated",
            },
            {
                name: "Model Downgrade",
                amount: modelDowngradeSavings,
                status: "Calculated",
            },
            {
                name: "Batch Processing",
                amount: batchSavings,
                status: batchShare > 0
                    ? `${batchShare * 100}% eligible traffic discounted`
                    : "Not eligible",
            },
            {
                name: "Committed Capacity Discount",
                amount: committedCapacitySavings,
                status: committedCapacityEligible
                    ? "Demo 20% discount applied"
                    : "Not eligible",
            },
        ],

        recommendation:
            bestModel === workload.model
                ? "Your current model is already the lowest-cost option under this rule."
                : `Consider switching to ${bestModel} to reduce your estimated cost.`,
    };
}
