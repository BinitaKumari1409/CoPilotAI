
import type { Workload } from "./costCalculator";
import { calculateMonthlyCost } from "./costCalculator";
import { getModelPricing } from "./pricing";
import { optimizeWorkload } from "./optimizer";
import { getTop3Models } from "./modelRecommendations";
import type { WorkloadLine } from "../components/MultipleWorkloads";

export function calculateMultipleWorkloads(workloads: WorkloadLine[]) {
    const results = workloads.map((item) => {
        const workload: Workload = {
            provider: item.provider,
            model: item.model,
            requests: item.requests,
            inputTokens: item.inputTokens,
            outputTokens: item.outputTokens,
            taskType: item.taskType,
            quality: item.quality,
            prefixShare: item.prefixShare,

            canWait: item.canWait >= 100 ? "Yes" : "No",

            // Batch eligibility is not collected separately yet.
            batchShare: 0,

            committedCapacity: "No",
        };

        const pricing = getModelPricing(
            workload.provider,
            workload.model
        );

        if (!pricing) return null;

        const current = calculateMonthlyCost(workload, pricing);
        const optimization = optimizeWorkload(workload);
        const topModels = getTop3Models(workload);

        return {
            id: item.id,
            provider: item.provider,
            model: item.model,

            currentCost:
                optimization?.currentCost ?? current.monthlyCost,

            optimizedCost:
                optimization?.optimizedCost ?? current.monthlyCost,

            monthlySavings:
                optimization?.monthlySavings ?? 0,

            recommendedModel:
                optimization?.recommendedModel ?? item.model,

            topModels,

            savingsBreakdown:
                optimization?.savingsBreakdown ?? [],
        };
    });

    const validResults = results.filter(
        (item) => item !== null
    );

    const totalCurrentCost = validResults.reduce(
        (total, item) => total + item.currentCost,
        0
    );

    const totalOptimizedCost = validResults.reduce(
        (total, item) => total + item.optimizedCost,
        0
    );

    const totalMonthlySavings =
        totalCurrentCost - totalOptimizedCost;

    return {
        results: validResults,
        totalCurrentCost,
        totalOptimizedCost,
        totalMonthlySavings,
        totalYearlySavings: totalMonthlySavings * 12,
    };
}
