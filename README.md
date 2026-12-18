# TokenTrim — LLM Cost Optimizer

**Estimate your LLM spending. Discover smarter ways to reduce costs.**

TokenTrim is a web-based LLM Cost Optimizer built with React, TypeScript, and Express. It helps users estimate monthly LLM API costs, compare configured models, manage workloads, and explore potential cost-saving opportunities.

## Features

### Cost Optimization
- Multi-provider model catalog covering OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, and Groq.
- Monthly input and output token cost calculations.
- Model recommendations based on configured pricing and quality tiers.
- Illustrative batch processing and prompt caching savings.
- Monthly cost breakdown and visual cost comparison charts.

### Workload Management
- Add, edit, and delete workloads.
- Configure request volume, token usage, task type, quality requirements, and optimization eligibility.
- Save workload configurations using browser LocalStorage.

### Backend and Lead API
- Express and TypeScript backend.
- REST API for contact form submissions.
- Zod-based input validation.
- API rate limiting.
- Security middleware using Helmet.
- CORS configuration.
- Backend health-check endpoint.
- React contact form connected to the backend API.

### Testing and Build
- Eight automated tests using Vitest.
- Cost-engine and intake-schema validation tests.
- TypeScript production builds.
- GitHub Actions CI workflow.

## Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend user interface |
| TypeScript | Type safety and application logic |
| Vite | Frontend development and build |
| CSS | Application styling |
| Recharts | Cost visualization |
| Lucide React | Icons |
| Express.js | Backend REST API |
| Zod | Input and schema validation |
| Helmet | Backend security headers |
| express-rate-limit | API rate limiting |
| Vitest | Automated testing |
| LocalStorage | Browser-based workload persistence |
| GitHub Actions | Continuous integration |

## Project Structure

```text
token-trim/
├── .github/
│   └── workflows/
│       └── ci.yml
├── client/
│   ├── src/
│   │   ├── data/
│   │   │   └── models.ts
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── LeadForm.tsx
│   │   ├── costEngine.ts
│   │   ├── costEngine.test.ts
│   │   ├── intakeSchema.ts
│   │   ├── intakeSchema.test.ts
│   │   └── optimizer.ts
│   └── package.json
├── server/
│   ├── src/
│   │   ├── db.ts
│   │   ├── index.ts
│   │   ├── leads.ts
│   │   └── leadSchema.ts
│   ├── .env.example
│   └── package.json
├── ARCHITECTURE.md
├── BUILD_LOG.md
├── CUSTOMER_CONVERSATIONS.md
├── GTM.md
├── LANDING_COPY.md
├── METRICS.md
├── MODEL_TIERS.md
├── PRICING_SOURCES.md
├── PROMPTS.md
├── README.md
├── RETRO.md
├── TESTS.md
└── UNIT_ECONOMICS.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Simar-dev502/token-trim.git
cd token-trim
```

### 2. Start the frontend

```bash
cd client
npm install
npm run dev
```

Open the URL displayed in your terminal, usually:

```text
http://localhost:5173
```

### 3. Start the backend

Open a second terminal:

```bash
cd token-trim/server
npm install
```

Create your local environment file using the example:

```powershell
Copy-Item .env.example .env
```

Configure the required environment values in `server/.env`.

Start the backend:

```bash
npm run dev
```

The backend normally runs at:

```text
http://localhost:5000
```

### 4. Verify the backend

Open:

```text
http://localhost:5000/api/health
```

Expected response:

```json
{
  "success": true,
  "message": "TokenTrim API is running",
  "environment": "development"
}
```

## Running Tests

From the client directory:

```bash
npm run test -- --run
```

Expected current result:

- Cost engine tests: 6 passed.
- Intake schema tests: 2 passed.
- Total: 8 passed.

## Production Builds

Frontend:

```bash
cd client
npm run build
```

Backend:

```bash
cd server
npm run build
```

## Cost Calculation

TokenTrim estimates monthly costs using:

**Input Cost**

Requests × Input Tokens × Input Price / 1,000,000

**Output Cost**

Requests × Output Tokens × Output Price / 1,000,000

**Monthly Cost**

Input Cost + Output Cost

All configured token prices are expressed in USD per million tokens.

## Optimization Methodology

The application currently uses deterministic pricing calculations and tier-based recommendation rules.

- Model switching compares configured models.
- Quality requirements determine the minimum permitted model tier.
- Batch processing uses an illustrative 50% discount assumption.
- Prompt caching uses an illustrative 90% discount assumption.
- Batch and caching estimates are calculated separately to avoid double counting.

These are configurable estimates, not guaranteed provider discounts.

## Current Limitations

TokenTrim is a working development prototype, not yet a production-ready service.

- Model pricing requires independent verification against official provider sources.
- Model tiers are manually configured and are not benchmark-validated.
- Batch and caching discounts use illustrative assumptions.
- Workloads are saved in browser LocalStorage.
- Lead submissions are validated by the backend but are not permanently stored in a database.
- Transactional email delivery is not implemented.
- Natural-language workload intake is not connected to a live LLM API.
- Public shareable reports are not implemented.
- Production deployment and end-to-end production testing are pending.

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

- Persistent database integration.
- LLM-powered natural-language workload intake.
- Verified model benchmarks and pricing.
- Transactional email notifications.
- Public shareable cost reports.
- Production deployment.
- Improved frontend performance and integration testing.

## Author

**Simarjeet Kaur**

- GitHub: [Simar-dev502](https://github.com/Simar-dev502)
- LinkedIn: [Simarjeet Kaur](https://www.linkedin.com/in/simarjeet-kaur-734b3729b/)

---

*TokenTrim — LLM Cost Intelligence*
