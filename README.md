# TokenTrim – LLM Cost Optimizer

**Estimate your LLM spending. Discover smarter ways to reduce costs.**

TokenTrim is a React and TypeScript-based web application that helps users estimate monthly Large Language Model (LLM) API costs, compare model prices and explore potential cost-saving opportunities.

## Features

- **Multi-provider model catalog:** Compare configured models from OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek and Groq.
- **Workload management:** Add, edit and delete workloads.
- **Cost calculation:** Estimate monthly input and output token costs.
- **Model optimization:** Identify cheaper lower-tier models based on configured pricing and quality-tier requirements.
- **Batch processing estimate:** Calculate illustrative savings for batch-eligible requests.
- **Prompt caching estimate:** Estimate potential savings from repeated prompt prefixes.
- **Cost breakdown:** Compare current and recommended costs for individual workloads.
- **Visual comparison:** View current and optimized costs using charts.
- **Local persistence:** Save workload configurations in browser LocalStorage.
- **Automated tests:** Verify core cost-engine calculations using Vitest.
- **Continuous integration:** Run tests and production builds through GitHub Actions.

## Tech Stack

| Technology | Purpose |
|---|---|
| React | User interface |
| TypeScript | Application logic and type safety |
| Vite | Development and build tool |
| CSS | Styling |
| Recharts | Cost comparison charts |
| Lucide React | Icons |
| Vitest | Unit testing |
| LocalStorage | Browser-based persistence |
| GitHub Actions | Continuous integration |

## Project Structure

```text
token-trim/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── client/
│   ├── src/
│   │   ├── data/
│   │   │   └── models.ts
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── costEngine.ts
│   │   ├── costEngine.test.ts
│   │   ├── optimizer.ts
│   │   └── main.tsx
│   ├── package.json
│   └── index.html
│
├── README.md
├── ARCHITECTURE.md
├── MODEL_TIERS.md
└── PRICING_SOURCES.md
```

## Getting Started

### Prerequisites

- Node.js 24 or compatible supported version
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/Simar-dev502/token-trim.git
```

Navigate to the client directory:

```bash
cd token-trim/client
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

`http://localhost:5173`

## Running Tests

Run the automated tests:

```bash
npm run test -- --run
```

Build the application:

```bash
npm run build
```

## Cost Calculation

TokenTrim calculates estimated monthly costs using:

**Input Cost**

Requests × Input Tokens × Input Price / 1,000,000

**Output Cost**

Requests × Output Tokens × Output Price / 1,000,000

**Monthly Cost**

Input Cost + Output Cost

All token prices are configured in USD per million tokens.

## Optimization Methodology

The prototype currently uses deterministic pricing and tier-based rules.

- Model switching compares cheaper models from the same provider.
- Quality requirements determine the minimum permitted model tier.
- Batch processing uses an illustrative 50% discount assumption.
- Prompt caching uses an illustrative 90% discount assumption.
- Batch and cache estimates are displayed separately from model-switching savings to avoid double counting.

These assumptions are estimates, not guaranteed provider discounts.

## Current Limitations

TokenTrim is currently a frontend prototype.

- Workloads are saved in browser LocalStorage.
- No production database or backend is connected.
- Natural-language LLM intake is not implemented.
- Lead capture and transactional email are not implemented.
- Public shareable reports are not implemented.
- Configured pricing values require verification against current official provider pricing.
- Model tiers are simplified classifications, not independently verified quality benchmarks.

## Pricing References

Official provider documentation:

- [OpenAI Pricing](https://developers.openai.com/api/docs/pricing)
- [Anthropic Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [Google Gemini Pricing](https://ai.google.dev/gemini-api/docs/pricing)
- [Mistral Pricing](https://docs.mistral.ai/inference/pricing)
- [DeepSeek Pricing](https://api-docs.deepseek.com/quick_start/pricing)
- [Groq Models](https://console.groq.com/docs/models)

See [PRICING_SOURCES.md](PRICING_SOURCES.md) for pricing assumptions and limitations.

## Future Improvements

- Backend and database integration.
- LLM-powered natural-language workload intake.
- Schema validation and inferred-value review.
- Provider-specific batch and cached-input pricing.
- Benchmark-backed model recommendations.
- Secure lead capture and email notifications.
- Shareable cost optimization reports.
- Rate limiting and usage protection.

## Author

**Simarjeet Kaur**

- GitHub: [Simar-dev502](https://github.com/Simar-dev502)

---

*TokenTrim – LLM Cost Intelligence*
