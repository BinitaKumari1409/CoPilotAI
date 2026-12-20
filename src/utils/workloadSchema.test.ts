
import { describe, it, expect } from "vitest";
import { validateWorkloadOutput } from "./workloadSchema";

describe("Workload Schema Validation", () => {
    it("Accepts valid structured workload data", () => {
        const data = {
            provider: "OpenAI",
            model: "GPT-4.1",
            requests: 10000,
            inputTokens: 1000,
            outputTokens: 500,
            taskType: "Chat",
            quality: "Medium",
            prefixShare: 20,
            canWait: "No",
            committedCapacity: "Yes",
        };

        expect(validateWorkloadOutput(data)).toBe(true);
    });

    it("Rejects invalid workload data", () => {
        const data = {
            provider: "OpenAI",
            model: "GPT-4.1",
            requests: -100,
            inputTokens: 1000,
            outputTokens: 500,
            taskType: "Chat",
            quality: "Medium",
            prefixShare: 20,
            canWait: "No",
            committedCapacity: "Yes",
        };

        expect(validateWorkloadOutput(data)).toBe(false);
    });
});
