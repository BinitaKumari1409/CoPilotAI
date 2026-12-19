
import type { ModelPricing } from "./costCalculator";

// DEMO PRICES: USD per 1 million tokens.
// Verify official prices before final submission.

export const pricingByProvider: Record<
    string,
    Record<string, ModelPricing>
> = {
    OpenAI: {
        "GPT-4.1": {
            inputPrice: 2,
            outputPrice: 8,
            cachedInputPrice: 0.5,
        },
        "GPT-4.1 mini": {
            inputPrice: 0.4,
            outputPrice: 1.6,
            cachedInputPrice: 0.1,
        },
        "GPT-4.1 nano": {
            inputPrice: 0.1,
            outputPrice: 0.4,
            cachedInputPrice: 0.025,
        },
    },

    Anthropic: {
        "Claude Sonnet": { inputPrice: 3, outputPrice: 15 },
        "Claude Haiku": { inputPrice: 0.8, outputPrice: 4 },
        "Claude Opus": { inputPrice: 15, outputPrice: 75 },
    },

    "Google Gemini": {
        "Gemini Pro": { inputPrice: 1.25, outputPrice: 10 },
        "Gemini Flash": { inputPrice: 0.3, outputPrice: 2.5 },
        "Gemini Flash Lite": { inputPrice: 0.1, outputPrice: 0.4 },
    },

    Mistral: {
        "Mistral Large": { inputPrice: 2, outputPrice: 6 },
        "Mistral Small": { inputPrice: 0.1, outputPrice: 0.3 },
        "Ministral": { inputPrice: 0.1, outputPrice: 0.1 },
    },

    DeepSeek: {
        "DeepSeek V3": { inputPrice: 0.27, outputPrice: 1.1 },
        "DeepSeek Chat": { inputPrice: 0.27, outputPrice: 1.1 },
        "DeepSeek Reasoner": { inputPrice: 0.55, outputPrice: 2.19 },
    },

    Groq: {
        "Llama 3.3 70B": { inputPrice: 0.59, outputPrice: 0.79 },
        "Llama 3.1 8B": { inputPrice: 0.05, outputPrice: 0.08 },
        "Gemma 2 9B": { inputPrice: 0.2, outputPrice: 0.2 },
    },
};

export function getModelPricing(
    provider: string,
    model: string
): ModelPricing | undefined {
    return pricingByProvider[provider]?.[model];
}
