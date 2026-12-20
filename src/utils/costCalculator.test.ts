
import { describe, it, expect } from 'vitest'
import { calculateMonthlyCost } from './costCalculator'
import type { Workload, ModelPricing } from './costCalculator'

const workload: Workload = {
    provider: 'OpenAI',
    model: 'GPT-4.1',
    requests: 1000,
    inputTokens: 1000,
    outputTokens: 500,
    taskType: 'Chat',
    quality: 'Good enough is fine',
    prefixShare: 50,
    canWait: 'No',
    committedCapacity: 'No',
}

const pricing: ModelPricing = {
    inputPrice: 2,
    outputPrice: 8,
    cachedInputPrice: 0.5,
}

describe('Cost Calculator Tests', () => {
    it('1. Calculates total input and output tokens', () => {
        const result = calculateMonthlyCost(workload, pricing)

        expect(result.totalInputTokens).toBe(1000000)
        expect(result.totalOutputTokens).toBe(500000)
    })

    it('2. Calculates monthly cost correctly', () => {
        const result = calculateMonthlyCost(workload, pricing)

        expect(result.monthlyCost).toBeCloseTo(5.25)
    })

    it('3. Calculates prompt caching savings', () => {
        const result = calculateMonthlyCost(workload, pricing)

        expect(result.cachingSavings).toBeCloseTo(0.75)
    })

    it('4. Uses normal input price when cached price is unavailable', () => {
        const normalPricing: ModelPricing = {
            inputPrice: 2,
            outputPrice: 8,
        }

        const result = calculateMonthlyCost(workload, normalPricing)

        expect(result.monthlyCost).toBeCloseTo(6)
    })

    it('5. Calculates yearly cost correctly', () => {
        const result = calculateMonthlyCost(workload, pricing)

        expect(result.yearlyCost).toBeCloseTo(63)
    })
})
