# CostPilotAI - Pricing Sources

## 1. Overview

CostPilotAI estimates AI API costs using input and output token pricing.

All prices used in the current application are demo values. They have not yet been fully verified against current official provider pricing.

## 2. Official Pricing References

| Provider      | Official Pricing URL                                     |
| ------------- | -------------------------------------------------------- |
| OpenAI        | https://developers.openai.com/api/docs/pricing           |
| Anthropic     | https://platform.claude.com/docs/en/about-claude/pricing |
| Google Gemini | https://ai.google.dev/gemini-api/docs/pricing            |
| Mistral       | https://mistral.ai/pricing/                              |
| DeepSeek      | https://api-docs.deepseek.com/quick_start/pricing        |
| Groq          | https://groq.com/pricing/                                |
| Together AI   | https://www.together.ai/pricing                          |

## 3. Pricing Calculation Method

The application estimates token costs using:

Input Cost = (Input Tokens / 1,000,000) × Input Price

Output Cost = (Output Tokens / 1,000,000) × Output Price

Monthly Cost = Input Cost + Output Cost

## 4. Pricing Optimization Methods

The application currently demonstrates these optimization methods:

- Model selection and cost comparison.
- Prompt caching estimation.
- Batch processing discount estimation.
- Committed capacity discount estimation.

Actual discounts depend on provider, model, API plan and eligibility.

## 5. Pricing Verification Policy

Before using this application for real business decisions:

- Verify model prices on official provider websites.
- Check input and output token rates separately.
- Check cached input pricing and cache conditions.
- Verify batch processing discounts.
- Verify committed-use or capacity discounts.
- Record the date of each pricing update.

## 6. Important Disclaimer

The current pricing configuration is for demonstration purposes only.

The application does not currently fetch live prices from provider APIs.

Actual API bills may differ because of model versions, usage tiers, regional pricing, caching rules and other provider charges.

## 7. Future Improvements

- Integrate live pricing checks.
- Update model prices automatically.
- Maintain pricing history.
- Add price change alerts.
- Verify optimization calculations against official provider billing rules.
