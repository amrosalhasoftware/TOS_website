AI Development — Best Practices (concise)

Purpose
This document captures proven practices for building reliable, secure, and maintainable AI/LLM-driven developer tooling (agents, skills, hooks) so agents and humans can follow the same rules.

Principles
- Single Responsibility: each agent/skill implements one responsibility (spec parsing, test generation, scaffolding, content drafting).
- Idempotence: agents should be safe to run multiple times. Use deterministic file paths and checks before writing.
- Small outputs: prefer many small, focused outputs (single test file, one component) over huge code dumps.
- Explicit contracts: define input and output schemas (JSON Schema or TypeScript interfaces) for every skill.
- Fail-hard, explain-softly: when an agent cannot complete a task, it should return a clear failure message with suggested next steps.

Security & Secrets
- Never commit API keys. Use environment variables (.env) and a secrets manager for CI.
- Limit scope: use least-privilege API keys and sandbox model calls where possible.
- Sanitize: remove or redact sensitive workspace contents before sending to external APIs.

Prompting & Reproducibility
- Keep canonical prompt templates in `ai/prompts/` with versioning.
- Include explicit system instructions that reference `CODING-STANDARDS.md` and `ai/code-registry.json`.
- Provide representative few-shot examples when needed.

Schema & Validation
- Produce JSON outputs validated against schema. If generating code, include a small metadata JSON: { files: [...], types: [...], dependencies: [...] }.
- Validate LLM outputs before writing to disk. If validation fails, write to `ai/output/review/` and notify the user.

Testing & CI
- Unit-test skills: mock model responses and assert the transformation logic.
- Integration test for agents: run against small fixture specs and assert expected files are created (in a temp directory).
- Include linting and type checks for generated TypeScript.

Observability & Auditing
- Log agent runs to `ai/logs/` with timestamps, input spec path, model name, and outputs produced (no secrets).
- Maintain a change manifest for each agent run (files added/modified) to facilitate code review.

Model management
- Abstract provider behind a ModelClient interface so multiple providers (Anthropic, OpenAI) are pluggable.
- Support model fallback and throttling: retry with exponential backoff and graceful degradation.

Human-in-the-loop
- Always produce an explicit review step for any code change: generated files should be placed in a `ai/output/` or feature branch and require a human to move to `the-other-side/src/`.
- Provide concise explanations for generated code and include TODOs where manual decisions are needed.

Reusability & Registry
- Update `ai/code-registry.json` when adding reusable types/utilities/components.
- Prefer importing existing shared components rather than generating duplicates.

Accessibility & Quality
- Include accessibility checks for UI scaffolds (e.g., ensure images include alt text, color contrast tokens used).
- Generate Storybook stories and basic unit tests for components.

Operational
- Rate-limit model calls and batch work where possible.
- Cache responses for identical prompts for a short TTL to reduce costs.

Where to look
- Store canonical templates under `ai/prompts/`.
- Store schemas under `ai/schemas/` and example fixtures under `ai/fixtures/`.


