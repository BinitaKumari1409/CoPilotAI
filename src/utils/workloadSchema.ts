
export interface ParsedWorkload {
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
}

export function validateWorkloadOutput(
    value: unknown
): value is ParsedWorkload {
    if (!value || typeof value !== "object") return false;

    const item = value as Record<string, unknown>;

    return (
        typeof item.provider === "string" &&
        item.provider.trim().length > 0 &&
        typeof item.model === "string" &&
        item.model.trim().length > 0 &&
        typeof item.requests === "number" &&
        Number.isInteger(item.requests) &&
        item.requests > 0 &&
        typeof item.inputTokens === "number" &&
        Number.isInteger(item.inputTokens) &&
        item.inputTokens >= 0 &&
        typeof item.outputTokens === "number" &&
        Number.isInteger(item.outputTokens) &&
        item.outputTokens >= 0 &&
        typeof item.taskType === "string" &&
        typeof item.quality === "string" &&
        typeof item.prefixShare === "number" &&
        item.prefixShare >= 0 &&
        item.prefixShare <= 100 &&
        (item.canWait === "Yes" || item.canWait === "No") &&
        (item.committedCapacity === "Yes" ||
            item.committedCapacity === "No")
    );
}
