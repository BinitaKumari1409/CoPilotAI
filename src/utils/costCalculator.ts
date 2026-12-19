
export interface Workload {
    provider: string;
    model: string;
    requests: number;
    inputTokens: number;
    outputTokens: number;
    taskType: string;
    quality: string;
    prefixShare: number;
    canWait: string;
    committedCapacity: string;
    batchShare?: number;
}

export interface ModelPricing {
    inputPrice: number;
    outputPrice: number;
    cachedInputPrice?: number;
}

export function calculateMonthlyCost(
    workload: Workload,
    pricing: ModelPricing
) {
    const totalInputTokens =
        workload.requests * workload.inputTokens;

    const totalOutputTokens =
        workload.requests * workload.outputTokens;

    // Repeated prefix tokens eligible for caching
    const cachedInputTokens =
        totalInputTokens * (workload.prefixShare / 100);

    const normalInputTokens =
        totalInputTokens - cachedInputTokens;

    // Normal input cost
    const inputCost =
        (normalInputTokens / 1_000_000) * pricing.inputPrice;

    // Cached input cost
    const cachedInputCost =
        pricing.cachedInputPrice !== undefined
            ? (cachedInputTokens / 1_000_000) *
            pricing.cachedInputPrice
            : (cachedInputTokens / 1_000_000) *
            pricing.inputPrice;

    // Output cost
    const outputCost =
        (totalOutputTokens / 1_000_000) * pricing.outputPrice;

    const monthlyCost =
        inputCost + cachedInputCost + outputCost;

    const costWithoutCaching =
        (totalInputTokens / 1_000_000) * pricing.inputPrice +
        outputCost;

    const cachingSavings =
        costWithoutCaching - monthlyCost;

    return {
        totalInputTokens,
        totalOutputTokens,
        cachedInputTokens,
        normalInputTokens,
        inputCost,
        cachedInputCost,
        outputCost,
        monthlyCost,
        yearlyCost: monthlyCost * 12,
        cachingSavings,
    };
}
