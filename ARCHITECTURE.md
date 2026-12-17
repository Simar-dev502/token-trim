
# TokenTrim - System Architecture

## 1. Overview

TokenTrim is a web-based LLM Cost Optimizer prototype.

It helps users estimate LLM API spending, compare model costs and identify possible cost-saving opportunities.

## 2. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React |
| Language | TypeScript |
| Build Tool | Vite |
| Styling | CSS |
| Charts | Recharts |
| Icons | Lucide React |
| Testing | Vitest |
| Data Persistence | Browser LocalStorage |
| CI | GitHub Actions |

## 3. High-Level Architecture

User
  |
  v
React Dashboard (App.tsx)
  |
  +---- Workload Configuration
  |
  +---- Cost Engine (costEngine.ts)
  |       |
  |       +---- Model Pricing Catalog
  |       +---- Batch Savings Estimate
  |       +---- Cache Savings Estimate
  |
  +---- Optimizer (optimizer.ts)
  |       |
  |       +---- Model Tier Filtering
  |       +---- Quality Requirement
  |       +---- Savings Calculation
  |
  +---- Cost Breakdown and Charts
  |
  +---- LocalStorage Persistence

## 4. Main Modules

### App.tsx

Responsible for:
- Dashboard interface
- Workload creation and deletion
- Provider and model selection
- Quality requirement selection
- Workload persistence
- Displaying cost estimates and charts

### data/models.ts

Contains the model catalog, provider names, model tiers and configured token prices.

### costEngine.ts

Calculates:
- Input token costs
- Output token costs
- Total monthly cost
- Estimated batch savings
- Estimated prompt caching savings

### optimizer.ts

Compares models from the same provider and recommends a cheaper lower-tier alternative when it satisfies the selected quality tier.

## 5. Data Persistence

The prototype uses browser LocalStorage.

Workloads are saved under:

`tokentrim-workloads`

Data remains available after a browser refresh on the same browser and device.

## 6. Testing

Vitest tests cover:
- Standard cost calculation
- Zero request handling
- Unknown model handling
- Batch savings calculation
- Cache savings calculation

## 7. Current Limitations

- No production backend is connected yet.
- No database-backed lead capture.
- No transactional email integration.
- No LLM-powered natural-language intake.
- No public shareable report backend.
- Pricing and discount assumptions require verification.
- LocalStorage is not shared across devices.

## 8. Future Architecture

A production version could introduce:
- Node.js backend API
- PostgreSQL or Supabase database
- LLM-powered workload intake with schema validation
- Resend transactional email
- Rate limiting and usage controls
- Public report sharing with privacy protection
