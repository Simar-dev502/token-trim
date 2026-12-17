
# TokenTrim - Model Tier Classification

## 1. Purpose

TokenTrim groups language models into three tiers to help users understand possible cost and capability trade-offs.

These tiers are simplified categories for the prototype. They are not official provider rankings.

## 2. Model Categories

### Flagship Models

Designed for workloads where complex reasoning, accuracy and advanced capabilities are important.

Examples in the current prototype:
- GPT-4o
- Claude Opus
- Gemini Pro
- Mistral Large 4
- DeepSeek Pro
- GPT OSS 120B

### Mid-tier Models

Designed to balance cost and capability for general-purpose workloads.

Examples:
- GPT-4.1 mini
- Claude Sonnet
- Gemini Flash
- Mistral Small 4
- DeepSeek Chat
- GPT OSS 20B

### Small Models

Designed for simpler tasks where lower cost and faster responses may be priorities.

Examples:
- GPT-4o mini
- Claude Haiku
- Gemini Flash Lite
- Ministral 3 3B
- DeepSeek Flash
- Llama 3.2 3B

## 3. Quality Requirements

TokenTrim uses three user-selected quality levels:

| Quality requirement | Minimum tier allowed |
|---|---|
| High | Flagship |
| Medium | Mid |
| Low | Small |

A lower-tier recommendation is only considered when it meets the selected minimum tier.

## 4. Recommendation Logic

The prototype:

1. Identifies the currently selected model.
2. Finds cheaper models from the same provider.
3. Checks whether the candidate satisfies the selected tier requirement.
4. Estimates the candidate's monthly cost.
5. Calculates potential monthly and annual savings.

## 5. Limitations

- Tier classifications are manually assigned.
- The prototype does not yet use independent benchmark scores.
- A model's tier does not guarantee accuracy or quality.
- Users should test candidate models on representative prompts before switching.
- Model availability and names may change.

## 6. Future Improvements

- Add benchmark scores from public evaluation sources.
- Support cross-provider model comparisons.
- Add task-specific model recommendations.
- Let users compare latency, quality and cost together.
- Maintain a dated model availability and pricing catalog.
