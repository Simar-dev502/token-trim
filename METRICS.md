# TokenTrim – Product Metrics

## 1. Purpose

Product metrics will help evaluate whether TokenTrim provides meaningful value to developers and businesses using Large Language Models.

The current metrics are proposed measurement criteria. Production analytics have not yet been implemented.

## 2. North Star Metric

**North Star Metric: Weekly Successful Cost Analyses**

This measures the number of workload analyses successfully completed by users in a week.

A successful analysis means that a user:
- Creates or enters at least one workload.
- Receives a completed monthly cost estimate.
- Can view model alternatives and optimization recommendations.

This metric focuses on actual product value rather than simply counting website visits or daily active users.

## 3. Three Input Metrics

The following three metrics are expected to influence the North Star Metric:

### 1. Workload Creation Rate
Percentage of new visitors or users who create their first workload.

This measures whether users understand how to start using TokenTrim.

### 2. Analysis Completion Rate
Percentage of users who successfully complete a cost analysis after creating a workload.

This helps identify problems with the cost engine, validation, or user experience.

### 3. Return Analysis Rate
Percentage of users who return and complete another cost analysis within seven days.

This indicates whether users find enough continuing value to use the product again.

These metrics are proposed and require real usage data for validation.

## 4. Initial Instrumentation Plan

After deployment, TokenTrim should track the following events:

| Event | Purpose |
|---|---|
| `workload_created` | Measure workload creation |
| `analysis_started` | Track analysis attempts |
| `analysis_completed` | Measure successful analyses |
| `analysis_failed` | Identify errors |
| `recommendation_viewed` | Understand recommendation engagement |
| `report_shared` | Measure report sharing |
| `pricing_viewed` | Measure potential purchase interest |

Analytics should avoid collecting sensitive workload information, API keys, or personally identifiable information unnecessarily.

The first implementation should use privacy-conscious event tracking and a simple dashboard for weekly review.

## 5. Reliability Metrics

The following technical metrics should also be monitored:

- Frontend error rate.
- Backend API response time.
- Cost calculation test success rate.
- JSON validation failure rate.
- Service availability.

Automated tests should continue running through the project's CI workflow.

## 6. Business Metrics

After a commercial launch, TokenTrim should measure:

- Monthly recurring revenue (MRR).
- Free-to-paid conversion rate.
- Customer acquisition cost (CAC).
- Monthly churn rate.
- Average revenue per paying account.
- Gross margin.

These metrics are not currently available because subscriptions and payment processing have not been implemented.

## 7. Initial Success Targets

The following are proposed early-stage targets:

- At least 80% of new users complete one workload analysis.
- At least 95% of valid cost calculations complete successfully.
- Automated tests remain passing.
- Collect feedback from at least 10 target users.
- Observe users returning for another analysis within seven days.

These are future targets, not measured achievements.

## 8. Pivot Threshold

After the first 100 qualified users have tried the product, review the results.

If fewer than 20% complete a successful cost analysis, investigate onboarding, workload input complexity, and calculation reliability.

If users complete analyses but fewer than 10% return within seven days, conduct follow-up interviews to understand whether the product provides enough recurring value.

These thresholds are proposed decision rules, not current performance results.

## 9. Current Status and Next Steps

The current prototype supports local workload persistence and automated unit tests.

Production analytics, user tracking, and business metrics collection have not yet been implemented.

The next steps are to deploy the application, add privacy-conscious analytics, collect real user feedback, and review the North Star Metric and input metrics using actual usage data.