AI agent support files — The Other Side

Purpose

Provide definitions and scaffolding for AI agents and skills that will assist spec-driven development: generating tests from specs, scaffolding components, and creating content drafts.

Structure
- ai/agents/ — top-level agent definitions (e.g., spec-agent, scaffold-agent)
- ai/skills/ — small, focused skills (spec-parser, test-generator, component-scaffold)
- ai/hooks/ — hooks for CI, PR checks, and review
- ai/context/ — project context (design tokens, specs, research) provided to agents

Agent responsibilities
- Spec-Agent: parse human-readable specs to produce failing tests and acceptance test plans.
- Scaffold-Agent: create initial Angular component stubs, routes, and storybook stories from approved specs.
- Content-Agent: draft marketing copy (hero headlines, menu descriptions) following brand voice.

Example workflow
1. Developer writes a Gherkin spec in specs/ and tags priority.
2. Spec-Agent generates a Jest/Cypress test skeleton in tests/ that fails.
3. Scaffold-Agent creates minimal component and prop-based stories to support test.
4. Developer runs tests, iterates.

Security and privacy
- Agents operate on local workspace content only.
- Any external model/API calls must be configured with environment keys in .env and approved by the developer.

Next steps
- Implement agent connectors (Claude/OpenAI) and local wrappers.
- Create a small CLI to run an agent on a spec file and emit tests.
