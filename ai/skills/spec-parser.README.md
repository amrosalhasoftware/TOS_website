Spec Parser — skill

Purpose: parse Gherkin-style specs into structured JSON (scenarios, steps, acceptance criteria).

Inputs: Markdown spec file path
Outputs: JSON schema with feature, scenarios, steps, tags, and priorities.

Example output
{
  "feature": "Homepage",
  "scenarios": [
    { "name": "Hero CTA navigates to order", "steps": ["Given...","When...","Then..."] }
  ]
}

Notes: This skill will be used by Spec-Agent to create test skeletons.
