# TokenTrim – Project Retrospective

## 1. What Went Well?

One of the most successful parts of building TokenTrim was creating a working frontend that brings multiple LLM cost-related features together in one dashboard. The application allows users to add workloads, select providers and models, enter token usage, and view estimated monthly costs.

The project also helped me understand how to divide an application into reusable modules. The model catalog, cost engine, and optimization logic are maintained separately instead of putting all calculations inside the main React component.

Another positive outcome was implementing localStorage persistence. Workload information remains available after refreshing the browser. I also added automated tests using Vitest and configured a GitHub Actions workflow to run tests and build the application.

These steps made the prototype easier to test and maintain. The project gave me practical experience with React, TypeScript, Git, automated testing, and basic software architecture.

## 2. What Were the Biggest Challenges?

One challenge was implementing cost calculations correctly. LLM pricing uses different input and output token rates, so the calculation needed to account for both separately and scale them by monthly request volume.

Another challenge was understanding how optimization techniques interact. Batch processing and prompt caching can affect different portions of a workload. Applying savings without considering overlapping eligible requests could produce misleading estimates.

Model recommendations were also challenging because a lower price does not automatically mean a model is suitable for every task. I introduced quality requirement levels to make the recommendation logic more cautious, although these levels are currently manually assigned rather than benchmark-validated.

I also encountered Git synchronization issues while pushing the initial project to GitHub. Resolving the unrelated-history issue helped me understand remote repository synchronization.

These challenges showed me why testing, clear assumptions, and accurate documentation are important.

## 3. What Technical Decisions and Trade-offs Were Made?

I selected React with TypeScript and Vite for the frontend. React made it easier to build reusable dashboard components, while TypeScript helped define workload and model data structures.

I used localStorage for persistence because it was a simple way to preserve user-entered workloads without requiring a backend during the prototype stage.

For testing, I selected Vitest because it integrates well with the Vite environment. GitHub Actions was added to automate testing and production builds.

A major trade-off was using a manually maintained pricing catalog instead of live provider integrations. This allowed the cost engine to work without API credentials, but it also means the prices need independent verification.

Similarly, optimization discounts are illustrative assumptions rather than guaranteed provider discounts. The prototype prioritizes understandable calculations over claiming production-level accuracy.

## 4. What Would I Improve If I Had More Time?

The first improvement would be implementing a backend and database so users could securely save workloads and access their reports across devices.

Next, I would integrate a language model for natural-language workload intake. Users could describe their AI usage in plain English, and the system would convert it into structured data. The Zod validation schema already provides a starting point for validating this information.

I would also improve model recommendations using reliable benchmarks, task-specific quality evaluation, and verified provider pricing.

Other improvements would include public shareable reports, lead capture, transactional email, API rate limiting, and stronger error handling.

Finally, I would add more automated tests, including edge cases for cost calculations and integration tests for backend workflows.

## 5. What Did I Learn From This Project?

Building TokenTrim helped me understand how a software idea develops into a structured application. I gained practical experience with React, TypeScript, data modeling, localStorage, pricing calculations, and unit testing.

I also learned that software development is not only about writing code. Documentation, version control, testing, and communicating limitations are equally important.

One important lesson was that estimated savings should not be presented as guaranteed savings. Pricing assumptions, model quality, and provider-specific conditions must be considered before recommending a change.

The project also improved my understanding of modular architecture. Separating the cost engine and optimizer made the application easier to understand and test.

Overall, TokenTrim is a useful learning prototype and a foundation for a more complete LLM cost optimization product. The next stage is to implement the missing backend and integrations, validate the pricing data, and test the product with real users.

