AI tools README — Usage

How the AI agents will assist development

- Generate failing tests from specs (spec-agent)
- Scaffold components and Storybook stories (scaffold-agent)
- Draft marketing content and alt text (content-agent)

How to run (future)
1. Configure model API keys in .env (ANTHROPIC_API_KEY, OPENAI_API_KEY).
2. Run agent locally:

   node ai/agents/spec-agent.js specs/homepage.spec.md

This will produce test skeletons under tests/ and scaffolding suggestions under src/.

Security
- Model keys are never committed.
- Agents read only workspace files listed in ai/spec-agent.json.

## Coding standards

All agents, skills, and scaffolders must follow the project's coding standards documented in `CODING-STANDARDS.md` at the repository root. Key requirements for agent output:
- No casting: avoid `as` or other casts. Produce well-typed TypeScript interfaces and types. Create new types only when they do not duplicate existing ones.
- Route structure: each top-level route must have an orchestrating component and an optional service. Services are injected only into their orchestrating component. Nested components must be dumb (presentational) and receive data via @Input/. Output events via @Output.
- Reusability: check `ai/code-registry.json` before adding new utilities, types, interfaces or components. Consolidate reusable code into `src/app/shared/` and `src/app/utils/`.
- Purity: prefer pure functions. Document input/output for each function in comments to aid testing.
- Themeability: use a theme provider (CSS variables / tokens) and keep theme-specific values in `design-system/` so themes can be swapped easily.

Agents must update `ai/code-registry.json` programmatically when they add new types, interfaces, utilities, or shared components so duplication is avoided.

Refer to `CODING-STANDARDS.md` for the full rules and examples.

## AI best practices

Agents should follow the guidelines in `ai/ai-best-practices.md` when generating code, prompts, or making external model calls. Key enforcement points:
- Use `ai/prompts/` templates and `ai/schemas/` to validate inputs/outputs.
- Emit a manifest for each run in `ai/output/manifests/` with a list of files created/changed and a short rationale.
- Place generated code in `ai/output/` for human review before moving it into the Angular app.
- Update `ai/code-registry.json` for any new reusable symbol.

Next steps
- Implement the agents' JavaScript entrypoints and npm scripts in package.json.
