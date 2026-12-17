# TokenTrim - System Architecture

## 1. Overview

TokenTrim is a web-based LLM Cost Optimizer prototype.

It helps users estimate LLM API spending, compare model costs and identify possible cost-saving opportunities through workload analysis and model recommendations.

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
| Schema Validation | Zod |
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
  |       +---- Top 3 Model Alternatives
  |       +---- Monthly and Annual Savings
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
- Displaying Top 3 Model Alternatives

### data/models.ts

Contains the model catalog, provider names, manually assigned model tiers and configured token prices.

### costEngine.ts

Calculates:
- Input token costs
- Output token costs
- Total monthly cost
- Estimated batch savings
- Estimated prompt caching savings

### optimizer.ts

Provides:
- Same-provider lower-tier model recommendations
- Quality-tier filtering
- Top 3 lower-cost model alternatives across supported providers
- Monthly and annual savings estimates

Alternative recommendations use configured prices and manually assigned quality tiers. They are estimates, not verified quality benchmarks.

### intakeSchema.ts

Uses Zod to validate structured workload intake data, including required fields, numeric values and percentage limits.

This module provides schema validation only; live LLM-powered intake is not connected.

## 5. Data Persistence

The prototype uses browser LocalStorage.

Workloads are saved under:

`tokentrim-workloads`

Data remains available after a browser refresh on the same browser and device.

Fallback defaults are applied when older saved workload records do not contain newer optional fields.

## 6. Testing

Vitest tests cover 8 test cases across 2 test files.

Cost engine tests cover:
- Standard cost calculation
- Zero request handling
- Unknown model handling
- Batch savings calculation
- Cache savings calculation
- Batch eligibility percentage limits

Intake schema tests cover:
- Valid structured JSON acceptance
- Invalid data and missing required fields rejection

Latest local test result: 8 tests passed, 0 failed.

## 7. Current Limitations

- No production backend is connected yet.
- No database-backed lead capture.
- No transactional email integration.
- No live LLM-powered natural-language intake.
- No public shareable report backend.
- Pricing and discount assumptions require independent verification.
- Model quality tiers are manually assigned and are not verified benchmarks.
- LocalStorage is not shared across devices.

## 8. Future Architecture

A production version could introduce:
- Node.js backend API
- PostgreSQL or Supabase database
- LLM-powered workload intake with schema validation
- Resend transactional email
- Rate limiting and usage controls
- Public report sharing with privacy protection
- Verified model benchmark data and regularly updated pricing
- Dynamic Open Graph and Twitter metadata