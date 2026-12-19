# TokenTrim — LLM Cost Optimizer

**Estimate your LLM spending. Discover smarter ways to reduce costs.**

TokenTrim is a web-based LLM Cost Optimizer built with React, TypeScript, and Express. It helps users estimate monthly LLM API costs, compare configured models, manage workloads, and explore potential cost-saving opportunities.

**Repository:** [GitHub — TokenTrim](https://github.com/Simar-dev502/token-trim)

**Deployment:** Pending

## Features

### Cost Optimization
- Multi-provider model catalog covering OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, and Groq.
- Monthly input and output token cost calculations.
- Model recommendations based on configured pricing and quality tiers.
- Illustrative batch processing and prompt caching savings.
- Monthly cost breakdown and visual cost comparison charts.
- Top model alternatives for workload optimization.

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

**Current scope:** Lead submissions are validated by the API but are not yet permanently stored or sent through transactional email.

### Testing and Build
- Eight automated tests using Vitest.
- Six cost-engine tests.
- Two intake-schema validation tests.
- Frontend TypeScript production build.
- Backend TypeScript build.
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
| Mongoose | MongoDB connection layer |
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

Open a second terminal from the project root:

```bash
cd server
npm install
```

Create a local environment file:

```powershell
Copy-Item .env.example .env
```

Configure the environment values in `server/.env`.

Start the backend:

```bash
npm run dev
```

The backend normally runs at:

```text
http://localhost:5000
```

### 4. Environment Variables

| Variable | Purpose | Default / Requirement |
|---|---|---|
| `PORT` | Backend server port | Defaults to `5000` |
| `NODE_ENV` | Runtime environment | Defaults to `development` |
| `CLIENT_URL` | Allowed frontend origin for CORS | Defaults to `http://localhost:5173` |
| `MONGODB_URI` | MongoDB connection URI | Configure when using the database connection |

Never commit real credentials or `.env` files to GitHub.

### 5. Verify the backend

Open:

```text
http://localhost:5000/api/health
```

Expected development response:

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

Latest recorded result:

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

TokenTrim estimates monthly costs using the following formulas.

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

These are configurable estimates, not guaranteed provider discounts or measured production savings.

## Engineering Trade-offs

### 1. React and Vite instead of a full-stack framework
React with Vite was selected to keep the frontend setup simple and focus on the cost calculation experience. The backend is maintained separately using Express.

### 2. LocalStorage instead of user accounts and cloud persistence
LocalStorage makes workload management available without authentication or database setup. The trade-off is that workloads are tied to the user's browser.

### 3. Deterministic optimization instead of live AI recommendations
Rule-based calculations make the current results predictable and easier to test. However, they do not provide real-time AI reasoning or benchmark-based recommendations.

### 4. Configured pricing and illustrative discounts
A manually maintained model catalog allows cost comparisons across providers. The trade-off is that pricing and model tiers require independent verification, and illustrative discounts may not match actual provider billing.

### 5. Validated lead API instead of a complete lead-management system
The Express API validates incoming lead submissions and applies rate limiting. Database persistence and transactional email are not yet implemented, so the current API should not be treated as a complete lead-management service.

## Current Limitations

TokenTrim is a working development prototype, not yet a production-ready service.

- Model pricing requires independent verification against official provider sources.
- Model tiers are manually configured and are not benchmark-validated.
- Batch and caching discounts use illustrative assumptions.
- Workloads are saved in browser LocalStorage.
- Lead submissions are validated but are not permanently stored in a database.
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

- Persistent database integration for lead submissions.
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