# TokenTrim — System Architecture

## 1. Overview

TokenTrim is a web-based LLM Cost Optimizer built using React, TypeScript, and Express.

It helps users estimate monthly LLM API spending, compare configured model costs, manage workloads, and explore potential cost-saving opportunities.

The application contains a frontend dashboard, a deterministic cost calculation engine, an optimization module, and a backend API for contact form submissions.

## 2. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React |
| Programming Language | TypeScript |
| Build Tool | Vite |
| Styling | CSS |
| Charts | Recharts |
| Icons | Lucide React |
| Backend | Node.js and Express |
| API Validation | Zod |
| Security Headers | Helmet |
| API Rate Limiting | express-rate-limit |
| Cross-Origin Requests | CORS |
| Testing | Vitest |
| Workload Persistence | Browser LocalStorage |
| CI | GitHub Actions |

## 3. High-Level Architecture

```text
                         USER
                           |
                           v
                  REACT FRONTEND
                      App.tsx
                           |
          +----------------+----------------+
          |                |                |
          v                v                v
    Workload Form     Cost Engine       Lead Form
          |           costEngine.ts    LeadForm.tsx
          |                |                |
          v                v                v
     Model Catalog     Optimizer       HTTP POST Request
     models.ts         optimizer.ts          |
                           |                 v
                           |          EXPRESS BACKEND
                           |             server/
                           |                 |
                           |        +--------+--------+
                           |        |        |        |
                           |        v        v        v
                           |      Zod    Rate Limit  Helmet
                           |        |
                           |        v
                           |    Lead API
                           |    /api/leads
                           |
                           v
                  Cost Results and Charts

             WORKLOAD DATA → BROWSER LOCALSTORAGE
```

## 4. Main Frontend Modules

### App.tsx

Responsible for:
- Main dashboard interface.
- Workload creation, editing, and deletion.
- Provider and model selection.
- Quality requirement selection.
- Workload persistence.
- Displaying cost estimates and charts.
- Displaying top model alternatives.
- Integrating the contact form.

### data/models.ts

Contains:
- Model identifiers and names.
- Provider information.
- Manually assigned model tiers.
- Configured input and output token prices.
- Pricing verification status.
- Current and legacy model status.

### costEngine.ts

Calculates:
- Input token costs.
- Output token costs.
- Total monthly cost.
- Estimated batch savings.
- Estimated prompt caching savings.

### optimizer.ts

Provides:
- Model recommendation logic.
- Quality-tier filtering.
- Lower-cost model alternatives.
- Monthly and annual savings estimates.

Recommendations use configured prices and manually assigned model tiers. They are estimates, not independently verified quality benchmarks.

### intakeSchema.ts

Uses Zod to validate structured workload intake data, including required fields, numeric values, and percentage limits.

This module provides schema validation only. Live LLM-powered natural-language intake is not connected.

### LeadForm.tsx

Provides the frontend contact form.

Responsibilities:
- Collecting name, email, and message.
- Sending form data to the backend using an HTTP POST request.
- Displaying the API response.
- Clearing fields after successful validation.

## 5. Backend Architecture

The backend is built using Node.js, Express, and TypeScript.

### server/src/index.ts

Responsible for:
- Initializing the Express application.
- Loading environment variables.
- Configuring Helmet and CORS.
- Parsing JSON request bodies.
- Applying API rate limiting.
- Registering backend routes.
- Providing a health-check endpoint.

### server/src/leads.ts

Handles contact form submissions through:

`POST /api/leads`

Responsibilities:
- Applying submission rate limiting.
- Validating incoming form data.
- Returning success or validation error responses.

### server/src/leadSchema.ts

Defines the Zod validation schema for:
- Name.
- Email.
- Company.
- Message.

Invalid submissions receive a structured validation error response.

### server/src/db.ts

Contains a MongoDB connection helper using Mongoose. Persistent database integration is not currently active in the running backend.

## 6. Data Persistence

The frontend uses browser LocalStorage.

Workloads are saved under:

`tokentrim-workloads`

Data remains available after refreshing the browser on the same browser and device.

The backend currently validates lead submissions but does not permanently store them in a database.

## 7. API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check backend availability |
| POST | `/api/leads` | Validate contact form submissions |

The backend uses environment variables for configuration. Secret values are stored locally in `.env` and excluded from Git using `.gitignore`.

## 8. Testing

Vitest tests cover eight test cases across two test files.

### Cost Engine Tests
- Standard cost calculation.
- Zero request handling.
- Unknown model handling.
- Batch savings calculation.
- Cache savings calculation.
- Batch eligibility percentage limits.

### Intake Schema Tests
- Valid structured JSON acceptance.
- Invalid data and missing required fields rejection.

Latest local test result: eight tests passed, zero failed.

Frontend and backend production builds have also completed successfully.

## 9. Current Limitations

- Database persistence is not active.
- Lead submissions are validated but not permanently stored.
- Transactional email delivery is not implemented.
- Live LLM-powered natural-language intake is not connected.
- Public shareable report functionality is not implemented.
- Production deployment is pending.
- Pricing and discount assumptions require independent verification.
- Model quality tiers are manually assigned and are not verified benchmarks.
- LocalStorage data is not shared across devices.

## 10. Future Architecture

A production version could introduce:
- MongoDB or PostgreSQL for persistent data storage.
- LLM-powered workload intake with schema validation.
- Transactional email integration using a provider such as Resend.
- Public report sharing with privacy protection.
- Verified model benchmark data.
- Regularly updated official pricing.
- Dynamic Open Graph and Twitter metadata.
- Production monitoring and stronger integration testing.

