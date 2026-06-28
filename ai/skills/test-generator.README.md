Test Generator — skill

Purpose: generate unit and E2E test skeletons (Jest + Angular Testing Library, Cypress) from parsed spec JSON.

Inputs: spec JSON from spec-parser
Outputs: test files under tests/unit/ and tests/e2e/

Behavior
- For unit tests: generate component-level tests with mocked services.
- For E2E: generate Cypress scenarios that mirror acceptance criteria.
- Add TODOs and data-testids to components for robust selectors.

Notes: Tests should be generated failing to support TDD workflow.
