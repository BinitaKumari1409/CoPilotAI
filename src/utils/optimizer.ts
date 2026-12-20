
import type { Workload } from "./costCalculator";
import { calculateMonthlyCost } from "./costCalculator";
import { pricingByProvider } from "./pricing";

export function optimizeWorkload(workload: Workload) {
    const models = pricingByProvider[workload.provider];

    if (!models) return null;

    const currentPricing = models[workload.model];

    if (!currentPricing) return null;

    // Calculate current cost without caching
    const currentWithoutCaching = calculateMonthlyCost(
        workload,
        {
            inputPrice: currentPricing.inputPrice,
            outputPrice: currentPricing.outputPrice,
        }
    );

    // Calculate current cost with caching
    const currentWithCaching = calculateMonthlyCost(
        workload,
        currentPricing
    );

    // Keep the current model if frontier quality is mandatory
    const requiresHighQuality =
        workload.quality === "Must stay frontier";

    let bestModel = workload.model;
    let bestResult = currentWithCaching;

    // Find the lowest-cost model within the selected provider
    if (!requiresHighQuality) {
        Object.entries(models).forEach(([modelName, pricing]) => {
            const result = calculateMonthlyCost(workload, pricing);

            if (result.monthlyCost < bestResult.monthlyCost) {
                bestModel = modelName;
                bestResult = result;
            }
        });
    }

    // Prompt caching savings
    const cachingSavings =
        currentWithoutCaching.monthlyCost -
        currentWithCaching.monthlyCost;

    // Model switching savings
    const modelDowngradeSavings =
        currentWithCaching.monthlyCost -
        bestResult.monthlyCost;

    // Batch processing discount
    const batchShare =
        workload.batchShare !== undefined
            ? Math.min(100, Math.max(0, workload.batchShare)) / 100
            : 0;

    const batchSavings =
        bestResult.monthlyCost * batchShare * 0.20;

    const costAfterBatch =
        bestResult.monthlyCost - batchSavings;

    // Committed capacity discount (demo assumption)
    const committedCapacityEligible =
        workload.committedCapacity === "Yes";

    const committedCapacitySavings =
        committedCapacityEligible
            ? costAfterBatch * 0.20
            : 0;

    const optimizedCost =
        costAfterBatch - committedCapacitySavings;

    // Total monthly savings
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
                status: requiresHighQuality
                    ? "Disabled: frontier quality required"
                    : "Calculated",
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
            requiresHighQuality
                ? "Current model retained because frontier quality is required."
                : bestModel === workload.model
                    ? "Your current model is already the lowest-cost option under this rule."
                    : `Consider switching to ${bestModel} to reduce your estimated cost.`,
    };
}
