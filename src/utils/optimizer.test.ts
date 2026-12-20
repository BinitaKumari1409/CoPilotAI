
import { describe, it, expect } from "vitest";
import { optimizeWorkload } from "./optimizer";
import type { Workload } from "./costCalculator";

describe("Optimizer Tests", () => {
    it("1. Keeps the current model when frontier quality is required", () => {
        const workload: Workload = {
            provider: "OpenAI",
            model: "GPT-4.1",
            requests: 1000,
            inputTokens: 1000,
            outputTokens: 500,
            taskType: "Chat",
            quality: "Must stay frontier",
            prefixShare: 0,
            canWait: "No",
            committedCapacity: "No",
            batchShare: 0,
        };

        const result = optimizeWorkload(workload);

        expect(result).not.toBeNull();
        expect(result?.recommendedModel).toBe("GPT-4.1");
        expect(result?.recommendation).toContain(
            "frontier quality is required"
        );
    });

    it("2. Applies batch and committed discounts sequentially without double counting", () => {
        const workload: Workload = {
            provider: "OpenAI",
            model: "GPT-4.1",
            requests: 1000,
            inputTokens: 1000,
            outputTokens: 500,
            taskType: "Chat",
            quality: "Must stay frontier",
            prefixShare: 0,
            canWait: "No",
            committedCapacity: "Yes",
            batchShare: 50,
        };

        const result = optimizeWorkload(workload);

        expect(result).not.toBeNull();

        if (!result) return;

        const baseCost = result.currentCost;

        // 50% traffic gets 20% batch discount = 10% overall
        const expectedBatchSavings = baseCost * 0.10;

        // 20% committed discount applies after batch discount
        const expectedCommittedSavings =
            (baseCost - expectedBatchSavings) * 0.20;

        const expectedOptimizedCost =
            baseCost -
            expectedBatchSavings -
            expectedCommittedSavings;

        expect(result.optimizedCost).toBeCloseTo(
            expectedOptimizedCost
        );

        expect(result.monthlySavings).toBeCloseTo(
            baseCost * 0.28
        );

        expect(
            result.savingsBreakdown[2].amount
        ).toBeCloseTo(expectedBatchSavings);

        expect(
            result.savingsBreakdown[3].amount
        ).toBeCloseTo(expectedCommittedSavings);
    });
});
