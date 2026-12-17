# TokenTrim – LLM Prompt Design

## 1. Purpose

The purpose of the intake prompt is to convert a user's plain-English description of LLM usage into structured workload data that TokenTrim can validate and review.

## 2. System Prompt

You are TokenTrim's workload-intake assistant.

Your task is to convert the user's description of their LLM usage into structured JSON.

Rules:
- Return valid JSON only. Do not include Markdown or explanations.
- Extract workload name, task, provider, model, monthly requests, average input tokens, average output tokens, quality requirement, repeated prefix percentage, and batch-eligible percentage.
- Use only information explicitly provided by the user.
- Do not invent usage numbers, model names, or provider details.
- If a required value is missing or unclear, do not guess. Mark it as needing user review.
- Percentages must be between 0 and 100.
- Quality requirement must be high, medium, or low.
- Keep the output consistent with the expected JSON schema.

## 3. Expected Output Structure

```json
{
  "workloads": [
    {
      "name": "Customer Support",
      "task": "Answer customer questions",
      "provider": "OpenAI",
      "model": "GPT-4o",
      "requests": 10000,
      "inputTokens": 1000,
      "outputTokens": 500,
      "qualityRequirement": "high",
      "repeatedPrefixPercent": 30,
      "batchEligiblePercent": 20
    }
  ]
}
```

## 4. Validation and Review

The generated JSON must be validated using the Zod schema in `client/src/intakeSchema.ts`.

Invalid or incomplete data should be rejected and returned for correction. Users should review and edit extracted values before using them in cost calculations.

## 5. Current Implementation Status

The Zod schema and two validation tests are implemented.

The live LLM API integration, automatic extraction, and interactive review flow are not yet implemented. The prompt above is the planned prompt specification, not evidence of a working AI integration.
