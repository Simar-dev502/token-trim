# TokenTrim — Project Retrospective

## 1. What Went Well?

One of the most successful parts of building TokenTrim was creating a working frontend that brings multiple LLM cost-related features together in one dashboard. Users can add workloads, select providers and models, enter token usage, and view estimated monthly costs.

The project helped me understand how to divide an application into reusable modules. The model catalog, cost engine, and optimization logic are maintained separately instead of putting all calculations inside the main React component.

Another positive outcome was implementing localStorage persistence. Workload information remains available after refreshing the browser. I also added automated tests using Vitest and configured a GitHub Actions workflow for testing and building the application.

During further development, I created an Express and TypeScript backend with a health-check endpoint, lead validation using Zod, and rate limiting. I connected a React Contact Us form to this backend and tested the integration successfully.

Overall, these achievements helped me gain practical experience with frontend development, backend APIs, testing, documentation, and Git-based collaboration workflows.

## 2. What Were the Biggest Challenges?

One challenge was implementing cost calculations correctly. LLM pricing uses different input and output token rates, so the calculation needed to account for both separately and scale them by monthly request volume.

Another challenge was understanding how optimization techniques interact. Batch processing and prompt caching can affect different portions of a workload. Applying savings without considering overlapping eligible requests could produce misleading estimates.

Model recommendations were also challenging because a lower price does not automatically mean a model is suitable for every task. I introduced quality requirement levels to make the recommendation logic more cautious, although these levels are currently manually assigned rather than benchmark-validated.

I also faced Git synchronization issues while pushing the initial project to GitHub. Later, I worked on backend setup, API validation, and connecting the frontend contact form. These tasks helped me understand how frontend and backend applications communicate through HTTP requests.

Another limitation was the database connection setup. Since persistent database integration was not completed, I kept the lead API functional with validation rather than claiming that submissions were permanently stored.

These challenges taught me the importance of testing, understanding technical limitations, and documenting assumptions clearly.

## 3. What Technical Decisions and Trade-offs Were Made?

I selected React with TypeScript and Vite for the frontend. React made it easier to build reusable dashboard components, while TypeScript helped define workload and model data structures.

I used localStorage for workload persistence because it was a simple way to preserve user-entered workloads without requiring users to create accounts or connect to a database.

For testing, I selected Vitest because it integrates well with the Vite environment. GitHub Actions was added to automate testing and production builds.

For the backend, I chose Express with TypeScript. Zod was used to validate lead submission data, while rate limiting and security middleware were added to protect API endpoints. The contact form communicates with the backend using HTTP requests.

A major trade-off was using a manually maintained pricing catalog instead of live provider integrations. This allows the cost engine to work without API credentials, but the prices need independent verification.

Similarly, optimization discounts are illustrative assumptions rather than guaranteed provider discounts. The project currently prioritizes understandable calculations and a working prototype over claiming production-level accuracy.

## 4. What Would I Improve If I Had More Time?

The first improvement would be connecting the backend to a database so lead submissions can be stored securely and accessed when needed. Currently, the API validates submissions but does not permanently save them.

Next, I would integrate a language model for natural-language workload intake. Users could describe their AI usage in plain English, and the system could convert it into structured data. The existing Zod validation schema provides a starting point for validating this information.

I would also improve model recommendations using reliable benchmarks, task-specific quality evaluation, and verified provider pricing.

Other improvements would include public shareable reports, privacy controls, transactional email, and stronger error handling. The contact form and basic API are already implemented, so these features would extend the existing backend.

I would also optimize the frontend production bundle, which currently produces a build-size warning, and add more integration tests for backend workflows.

Finally, I would deploy the application, test it with real users, collect feedback, and use that feedback to improve the product instead of relying only on assumptions.

## 5. What Did I Learn From This Project?

Building TokenTrim helped me understand how a software idea develops into a structured application. I gained practical experience with React, TypeScript, data modeling, localStorage, pricing calculations, and unit testing.

I also learned how frontend and backend applications communicate. Creating an Express API and connecting it to a React contact form helped me understand HTTP requests, JSON data, API responses, and input validation.

Another important learning experience was writing automated tests. I created six cost-engine tests and two intake-schema tests, and all eight passed. This showed me how automated testing can help identify problems before an application is delivered.

I also learned that software development is not only about writing code. Documentation, version control, testing, and communicating limitations are equally important.

One important lesson was that estimated savings should not be presented as guaranteed savings. Pricing assumptions, model quality, and provider-specific conditions must be considered before recommending a change.

Overall, TokenTrim improved my understanding of modular architecture and full-stack development. It is a useful learning prototype and a foundation for a more complete LLM cost optimization product.

