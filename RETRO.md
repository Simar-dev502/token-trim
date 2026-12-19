# TokenTrim — Project Retrospective

## 1. What was the hardest bug you hit, and how did you find it? What did you suspect, what did you try, and what actually worked?

One of the more difficult technical issues I encountered during TokenTrim development was a Git push rejection. When I initially tried to push my local project to GitHub, the push failed because the remote repository already contained changes that were not present in my local branch.

At that point, I did not independently identify the exact cause. I used ChatGPT to understand the error message and get guidance on the Git commands required to resolve it. The explanation helped me understand that the local and remote branches needed to be synchronized before pushing again.

I followed the suggested steps to fetch the remote changes, synchronize my local branch, and retry the push. After that, the changes were successfully pushed to GitHub. I also checked the repository status to confirm that the working tree was clean.

I would not describe this as a bug that I independently diagnosed and fixed. AI assistance played an important role in the troubleshooting process. However, I learned how to read a Git error message, understand why synchronization matters, and verify whether a command completed successfully.

This experience also taught me that copying commands without understanding their purpose is not a good long-term development habit. In future projects, I want to become more confident at identifying the cause of errors before asking for help.

## 2. What is one decision you reversed during the week, and what changed your mind?

I did not reverse a major technical decision during the development of TokenTrim. Most of the implementation followed the original direction of building a web-based LLM cost optimization prototype with a React and TypeScript frontend.

I selected React with TypeScript and Vite for the frontend, separated the model catalog and cost calculation logic into different modules, and used localStorage to preserve workload information across browser refreshes. Later, I also worked on an Express and TypeScript backend for the health-check endpoint and lead form validation.

Although the project scope developed as implementation progressed, I cannot honestly identify a specific decision that I first made and then deliberately reversed. Adding backend functionality was part of extending the prototype, rather than changing my mind about an earlier technical decision.

I also learned that not every project change is a reversed decision. Some changes are simply additional implementation work, while others are adjustments made because of technical limitations or time constraints.

If I work on TokenTrim further, I would document important decisions when they happen, including the original approach, the alternatives considered, and the reason for selecting a different option. This would make it easier to understand how the project evolved and explain technical trade-offs during future reviews.

I prefer documenting that no major decision reversal occurred rather than creating an artificial story to make the retrospective appear more impressive.

## 3. How did your intake prompt evolve? Show one input that broke your early version and how you fixed it.

The natural-language workload intake feature was part of the planned scope of TokenTrim, but I did not complete its actual LLM integration during this development period. Therefore, I do not have a tested sequence of prompts, an early prompt failure, or a verified prompt improvement to report.

The intended feature is to allow a user to describe their LLM usage in ordinary language instead of manually entering every workload field. For example, a user might describe how many requests their application receives, the average input and output token usage, and the type of task being performed. The system would then convert that description into structured workload information.

The expected output would contain fields such as provider, model, monthly requests, average input tokens, average output tokens, task type, quality requirement, repeated prefix share, and batch eligibility share. The extracted information would need to be validated before being used by the cost engine.

I understand that natural-language input can be incomplete or ambiguous. For example, a user may describe monthly API usage without specifying the average output tokens. A proper implementation should not silently invent that value. It should identify missing information and allow the user to review or edit the extracted fields.

However, these are planned design considerations, not results from a live LLM experiment. I did not test an actual intake prompt against real user inputs or measure its accuracy.

This taught me the difference between designing an AI feature and implementing and evaluating one. In future development, I would test prompts with different inputs, validate structured outputs, and document failures and improvements.

## 4. Which AI coding tools did you use, what did you use them for, what did you not trust, and describe one time an AI tool was wrong and you caught it.

I mainly used ChatGPT as an AI coding assistant while developing TokenTrim. I used it for explanations, code suggestions, understanding errors, preparing documentation, and guidance on frontend and backend implementation.

Since I am still developing my programming skills, ChatGPT helped me understand the purpose of different parts of the application. I also used the guidance to run terminal commands, install dependencies, execute production builds, and run automated tests. I understood some of the code and implementation decisions, although I still depended on assistance for several technical tasks.

I did not treat AI-generated code as proof that a feature was working. I used practical checks such as running the frontend and backend builds and executing the test suite. The frontend tests included cost-engine and intake-schema tests, and all eight tests passed during verification.

I would not blindly trust generated code, pricing information, model recommendations, security decisions, or claims that a feature is production-ready. These areas require independent verification and appropriate testing.

I cannot honestly describe a specific occasion when I identified an incorrect ChatGPT suggestion and corrected it myself. I do not remember a clear example of that happening during this project. Rather than inventing one, I would acknowledge that this is an area where I need to improve.

My main learning is that AI tools can make development easier, but the developer remains responsible for understanding, checking, and testing the final implementation.

## 5. Self-rate yourself from 1–10 on discipline, code quality, design sense, problem-solving, and product thinking. Give one sentence for each.

- **Discipline — 8/10:** I stayed involved throughout the development process, followed the implementation steps, and continued working on the project and its documentation.
- **Code quality — 7/10:** I tried to keep the application organized by separating important modules, using TypeScript, and adding automated tests, but I still need more independent coding and review experience.
- **Design sense — 7/10:** I was able to build a dashboard-style interface that presents workload information and cost estimates, although the visual design and user experience could be improved further.
- **Problem-solving — 6/10:** I can follow technical explanations, understand some error messages, and verify solutions, but I still depend on AI assistance when diagnosing unfamiliar problems.
- **Product thinking — 8/10:** I understood the purpose of TokenTrim as a tool for helping users estimate LLM spending and explore possible savings, while recognizing that pricing assumptions and optimization results need to be transparent.

These ratings reflect my current abilities rather than an attempt to present myself as an experienced developer. TokenTrim gave me practical exposure to frontend development, backend APIs, testing, Git, and product documentation. It also helped me identify areas where I need more practice, particularly independent debugging, writing code without assistance, and evaluating AI-generated solutions.

My next goal is to become more confident in understanding the code I write and making technical decisions independently.