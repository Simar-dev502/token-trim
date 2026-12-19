# TokenTrim — Six-Day Build Log

This log records the actual development timeline of TokenTrim. Work completed, lessons learned, blockers, and pending tasks are documented honestly.

## Day 1 — December 15, 2026

**Hours worked:** 0

**Shipped today:**
- Received the assignment email and reviewed the project requirements.
- No development work was started.

**Learned:** Understood that the assignment required an LLM cost optimization tool with engineering documentation and product thinking.

**Stuck on:** No technical work had started yet.

**Tomorrow:** Review the requirements and prepare to begin development.

## Day 2 — December 16, 2026

**Hours worked:** 0

**Shipped today:**
- No implementation work completed.
- Development had not started.

**Learned:** Identified the need to plan the core workload calculator, model pricing, and optimization features.

**Stuck on:** No technical blocker; development was yet to begin.

**Tomorrow:** Start the React and TypeScript application.

## Day 3 — December 17, 2026

**Hours worked:** Approximately 6

**Shipped today:**
- Created a React and TypeScript application using Vite.
- Set up the project structure and dependencies.
- Built the initial TokenTrim dashboard and workload form.
- Created a model catalog covering OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, and Groq.
- Implemented the initial cost calculation engine.
- Added workload persistence using browser localStorage.
- Added task type, quality requirement, repeated input prefix, and batch eligibility fields.
- Implemented illustrative caching and batch savings calculations.
- Added model optimization recommendations with quality-tier filtering.
- Added monthly cost breakdown and comparison chart.
- Installed Vitest and wrote initial cost-engine tests.
- Added a GitHub Actions workflow and initial documentation.

**Learned:** Learned how workload inputs, model pricing, and optimization assumptions contribute to estimated LLM costs.

**Stuck on:** Balancing model selection, workload inputs, and cost calculations while building the initial application.

**Tomorrow:** Expand testing, improve model information, and begin backend integration.

## Day 4 — December 18, 2026

**Hours worked:** Approximately 5

**Shipped today:**
- Expanded cost-engine test coverage to six tests.
- Added intake schema validation tests using Zod.
- Verified all eight frontend tests pass.
- Updated the model catalog and displayed pricing verification status.
- Added an Express and TypeScript backend API.
- Added Zod validation for lead submissions.
- Added API rate limiting and security middleware.
- Added a health-check endpoint.
- Created and connected the frontend Contact Us form to the backend lead endpoint.
- Added a root `.gitignore` and backend `.env.example`.
- Verified the frontend production build and backend TypeScript build.
- Tested the health endpoint and contact form API validation.
- Committed and pushed changes to GitHub.

**Learned:** Learned how frontend and backend communicate through API requests, and how validation and rate limiting help protect an API.

**Stuck on:** Connecting and verifying the frontend contact form with the backend API.

**Tomorrow:** Continue testing, review documentation, and work on remaining assignment requirements.

## Day 5 — December 19, 2026

**Hours worked:** Pending — development started today.

**Shipped today:** To be updated after completing today's work.

**Learned:** To be updated.

**Stuck on:** To be updated.

**Tomorrow:** Review remaining deliverables and continue implementation.

## Day 6 — December 20, 2026

**Hours worked:** Pending — to be updated after completing the day's work.

**Shipped today:** To be updated after completing the day's work.

**Learned:** To be updated.

**Stuck on:** To be updated.

**Tomorrow:** Final verification and submission preparation before the December 21 deadline.

## Current Limitations

- Model pricing and tier classifications still require independent verification against official sources.
- Batch and caching savings are estimates based on configured assumptions.
- Natural-language LLM intake is not connected to a live LLM API.
- Lead submissions are validated but not permanently stored in a database.
- Transactional email delivery is not implemented.
- Public shareable reports and production deployment are pending.
- Production-level end-to-end testing is pending.
