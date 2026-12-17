
# TokenTrim - Pricing Sources

Last reviewed: December 17, 2026

## 1. Purpose

TokenTrim estimates monthly LLM API costs using input and output token prices.

Prices are represented in USD per 1 million tokens.

The pricing catalog is maintained in:

`client/src/data/models.ts`

## 2. Official Pricing References

| Provider | Official pricing documentation |
|---|---|
| OpenAI | https://developers.openai.com/api/docs/pricing |
| Anthropic | https://platform.claude.com/docs/en/about-claude/pricing |
| Google Gemini | https://ai.google.dev/gemini-api/docs/pricing |
| Mistral | https://docs.mistral.ai/inference/pricing |
| DeepSeek | https://api-docs.deepseek.com/quick_start/pricing |
| Groq | https://console.groq.com/docs/models |

## 3. Pricing Method

For each workload:

Input Cost = Requests × Input Tokens × Input Price / 1,000,000

Output Cost = Requests × Output Tokens × Output Price / 1,000,000

Monthly Cost = Input Cost + Output Cost

The calculator uses the selected model's configured input and output prices.

## 4. Optimization Assumptions

The current prototype includes the following illustrative assumptions:

- Batch processing: 50% discount on eligible requests.
- Prompt caching: 90% discount on eligible repeated input prefixes.
- Model optimization: compares lower-tier models using configured token prices.
- Quality filtering: uses model tiers as a basic proxy for quality requirements.

These assumptions are estimates, not guaranteed provider discounts or quality benchmarks.

Batch and caching estimates are displayed separately and are not added to model-switching savings.

## 5. Important Limitations

- Prices in the initial model catalog are prototype values and have not all been independently verified against current provider rate cards.
- Actual prices can vary by model version, context length, region, processing mode and provider.
- Some providers offer separate cached-input and batch rates.
- Model tier does not guarantee output quality.
- Hosting providers may have different prices from the original model provider.
- Taxes, infrastructure charges and other fees are not included.

## 6. Maintenance

Before using TokenTrim for a real purchasing decision:

1. Check each official pricing page.
2. Confirm exact model IDs and availability.
3. Verify input, output, cached-input and batch rates.
4. Record the date of verification.
5. Update `client/src/data/models.ts`.
6. Run the cost engine tests.

TokenTrim is currently an estimation prototype and should not be treated as an actual billing system.
