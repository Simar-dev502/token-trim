# TokenTrim – Test Documentation

## 1. Testing Overview

TokenTrim uses Vitest for unit testing. The tests cover the deterministic cost engine and JSON schema validation for structured workload intake.

## 2. Cost Engine Tests

| Test | Expected Result |
|---|---|
| Calculates model cost correctly | Returns expected monthly cost |
| Handles zero requests | Returns zero |
| Handles unknown model | Returns zero |
| Calculates batch savings | Applies configured illustrative discount |
| Calculates cache savings | Excludes batch-eligible share |
| Caps batch eligibility above 100% | Uses 100% maximum eligibility |

## 3. Intake Validation Tests

| Test | Expected Result |
|---|---|
| Accepts valid structured JSON | Validation succeeds |
| Rejects invalid percentages and missing required fields | Validation fails |

**Important:** These are schema-validation tests. They do not test a live LLM API or actual AI-generated responses.

## 4. Running Tests

From the `client` directory, run:

```bash
npm run test -- --run
```

## 5. Test Results

Latest local test run: **8 tests passed**.

## 6. Limitations

- No live LLM integration is currently configured.
- No external provider API calls are tested.
- Pricing values and optimization discounts are illustrative and require verification.
- Tests cover the current frontend cost and validation logic, not production infrastructure.
