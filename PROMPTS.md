# CostPilotAI - LLM Prompts

## 1. Purpose

This document contains the prompt design for converting plain-English AI workload descriptions into structured workload data.

## 2. System Prompt

You are an AI workload extraction assistant.

Your task is to understand a user's description of AI API usage and extract structured workload information.

Return valid JSON only.

Do not invent missing values.

If a value is missing, use null.

## 3. Expected Output Schema

```json
{
  "provider": "OpenAI",
  "model": "GPT-4.1",
  "requests": 10000,
  "inputTokens": 1000,
  "outputTokens": 500,
  "taskType": "Chat",
  "quality": "Medium",
  "prefixShare": 20,
  "canWait": 10
}
```

## 4. Extraction Rules

- Identify the AI provider.
- Identify the model if mentioned.
- Extract monthly API requests.
- Extract average input tokens.
- Extract average output tokens.
- Identify the task type.
- Identify the quality requirement.
- Extract repeated prefix share as a percentage.
- Extract the percentage of requests that can wait up to 24 hours.
- Do not guess unknown values.

## 5. Example Input

I use GPT-4.1 for 10,000 monthly customer support requests. Each request uses around 1,000 input tokens and 500 output tokens. Around 20% of the input is repeated.

## 6. Example Structured Output

```json
{
  "provider": "OpenAI",
  "model": "GPT-4.1",
  "requests": 10000,
  "inputTokens": 1000,
  "outputTokens": 500,
  "taskType": "Customer Support",
  "quality": null,
  "prefixShare": 20,
  "canWait": null
}
```

## 7. Validation

Before using extracted data:

- Validate provider and model.
- Check that numeric values are valid.
- Check percentage values are between 0 and 100.
- Ask the user to review missing or uncertain values.

## 8. Fallback Behavior

If an LLM API is unavailable, use the application's current rule-based parsing logic.

## 9. Current Implementation Status

The current application uses rule-based parsing.

Real LLM API integration and schema validation are planned improvements.
